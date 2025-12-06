<template>
  <div class="app-container">
    <div class="maintenance-card-wrapper mb-4">
      <el-card>
        <div slot="header" class="box-card-header clearfix">
          <div class="box-card-header-title text-xl font-semibold">
            {{ $t("Maintenance Mode") }}
          </div>
        </div>
        <div class="setting-item-container">
          <div class="setting-text-content">
            <div class="setting-title">
              {{ $t("Maintenance Mode Enable/Disable") }}
            </div>
            <div class="setting-description">
              {{ $t("Enable/Disable Maintenance Mode on Game") }}
            </div>
          </div>
          <el-switch :value="selectData ? selectData.is_active : 0" :active-value="1" :inactive-value="0"
            @change="toggleMaintenanceMode" />
        </div>
      </el-card>
    </div>
    <div style="flex: 1; justify-self: flex-end; margin: 12px; text-align: right;">
      <el-button type="success" class="full-width-sm" @click="onUpdate" icon="el-icon-plus">
        {{ $t('Add New') }}
      </el-button>
    </div>
    <el-table :key="tableKey" v-loading="isLoading" :data="datatable" border fit highlight-current-row
      style="width: 100%; margin-top: 20px;">
      <el-table-column type="index" width="50" align="center" :label="$t('No.')" />
      <el-table-column v-for="column in tableColumns" :key="column.prop" :label="$t(column.label)" :align="column.align"
        :prop="column.prop" :width="column.width" :min-width="column.minWidth">
        <template v-slot="scope">
          <div v-if="column.prop === 'is_active'" class="flex items-center justify-center">
            <el-switch :value="scope.row.is_active" :active-value="1" :inactive-value="0" active-color="#13ce66"
              inactive-color="#ff4949" @change="handleStatusChange(scope.row)" />
          </div>
          <span v-else>
            {{ scope.row[column.prop] }}
          </span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Action')" align="center" width="200">
        <template v-slot="scope">
          <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; align-items: center;">
            <el-button size="mini" type="danger" @click="handleAssign(scope.row)">
              {{ $t('Delete') }}
            </el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <maintenance-form-dialog :show.sync="dialogControl.formVisible" :data="selectData" @save="getMaintenanceList" />
  </div>
</template>
<script>
import { getMaintenance, updateMaintenance } from '@/api/maintenance'
import MaintenanceFormDialog from '@/views/system/maintenance/components/form-dialog.vue'
import SearchForm from '@/views/system/announcement/components/search.vue'

export default {
  name: 'Maintenance',
  components: { MaintenanceFormDialog, SearchForm, },
  data() {
    return {
      searchQuery: {
        status: {
          type: 'select',
          optionValue: [
            { label: this.$t('Enable'), value: 1 },
            { label: this.$t('Disable'), value: 0 }
          ],
          label: this.$t('Status'),
          value: 0,
          span: 24,
          sm: 8
        }
      },
      tableKey: 0,
      isLoading: false,
      selectData: null,
      updateStatusRow: null,
      dialogControl: {
        formVisible: false,
        confirmVisible: false
      },
      currentAction: 'enable',
      datatable: [],
      tableColumns: [
        { label: 'Whitelist IP', align: 'center', prop: 'ip', sortable: true },
        { label: 'Description', align: 'center', prop: 'description', width: 200, sortable: true },
        { label: 'Status', align: 'center', prop: 'is_active', sortable: true }
      ],
    }
  },
  mounted() {
    this.getMaintenanceList()
  },
  methods: {
    updateMaintenanceAPI(params) {
      if (!this.selectData || !this.selectData.id) {
        this.$message.error(this.$t('Error: Maintenance configuration ID is missing.'));
        return Promise.reject('ID missing');
      }
      this.loading = true;
      return new Promise((resolve, reject) => {
        updateMaintenance(params, this.selectData.id).then(response => {
          if (response.status === 0) {
            this.$message.success(this.$t('Update successfully'))
            this.searchQuery.status.value = response.data.is_active;
            this.getMaintenanceList();
            resolve(response);
          } else {
            this.$message.error(response.message)
            reject(response);
          }
        }).catch(err => {
          this.$message.error(this.$t('Request failed'))
          reject(err);
        }).finally(() => {
          this.loading = false;
        });
      });
    },

    getMaintenanceList() {
      this.isLoading = true
      const params = {
        currency: this.$store.state.app.currency
      }
      getMaintenance(params).then(response => {
        if (response.status === 0) {
          this.selectData = response.data.lists
          this.datatable = this.selectData.config.allow_ips || []
          this.searchQuery.status.value = this.selectData.is_active
        }
      }).finally(() => {
        this.isLoading = false
      })
    },

    handleAssign(data) {
      this.$confirm(this.$t('Are you sure you want to delete?'), this.$t('Confirm'), {
        confirmButtonText: this.$t('OK'),
        cancelButtonText: this.$t('Cancel'),
        type: 'warning'
      }).then(() => {
        if (!this.selectData || !this.selectData.config || !this.selectData.config.allow_ips) return;
        const newAllowIps = this.selectData.config.allow_ips.filter(item => item.ip !== data.ip)
        const newParams = {
          currency: this.$store.state.app.currency,
          is_active: this.selectData.is_active,
          config: {
            ...this.selectData.config,
            allow_ips: newAllowIps
          }
        }

        this.updateMaintenanceAPI(newParams);

      }).catch(() => {
        this.$message({ type: 'info', message: this.$t('Delete canceled') })
      })
    },

    handleStatusChange(row) {
      const newStatus = row.is_active === 1 ? 0 : 1;
      const statusText = newStatus === 1 ? this.$t('Enable') : this.$t('Disable');
      const confirmMessage = `${this.$t('Are you sure you want to')} ${statusText} ${this.$t('this IP?')}`;

      this.$confirm(confirmMessage, this.$t('Warning'), {
        confirmButtonText: this.$t('OK'),
        cancelButtonText: this.$t('Cancel'),
        type: 'warning'
      }).then(() => {
        if (!this.selectData || !this.selectData.config || !this.selectData.config.allow_ips) return;
        const newAllowIps = this.selectData.config.allow_ips.map(item => {
          if (item.ip === row.ip) {
            return { ...item, is_active: newStatus };
          }
          return item;
        });
        const newParams = {
          currency: this.$store.state.app.currency,
          is_active: this.selectData.is_active,
          config: {
            ...this.selectData.config,
            allow_ips: newAllowIps
          }
        };

        this.updateMaintenanceAPI(newParams);

      }).catch(() => {
        this.$message({ type: 'info', message: this.$t('Status change canceled') });
        this.getMaintenanceList();
      });
    },

    onUpdate() {
      this.dialogControl.formVisible = true
    },
    toggleMaintenanceMode(newStatus) {
      if (!this.selectData) return;

      const statusText = newStatus === 1 ? this.$t('Enable') : this.$t('Disable');
      const confirmMessage = `${this.$t('Are you sure you want to')} ${statusText} ${this.$t('Maintenance Mode')}?`;

      this.$confirm(confirmMessage, this.$t('Warning'), {
        confirmButtonText: this.$t('OK'),
        cancelButtonText: this.$t('Cancel'),
        type: 'warning'
      }).then(() => {
        const newParams = {
          currency: this.$store.state.app.currency,
          is_active: newStatus,
          config: this.selectData.config
        };
        this.updateMaintenanceAPI(newParams);
      }).catch(() => {
        this.$message({ type: 'info', message: this.$t('Action canceled') });
        this.getMaintenanceList();
      });
    },
  }
}
</script>
<style scoped>
.maintenance-card-wrapper {
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}
.maintenance-card-wrapper .box-card-header-title {
  font-weight: 600;
  font-size: 1.25rem;
}

.setting-item-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.setting-text-content {
  display: flex;
  flex-direction: column;
  }

.setting-title {
  font-size: 0.875rem;
  color: #374151;
  margin-bottom: 0.25rem;
}

.setting-description {
  font-size: 0.75rem;
  color: #6b7280;
  font-weight: 500;
}
</style>
