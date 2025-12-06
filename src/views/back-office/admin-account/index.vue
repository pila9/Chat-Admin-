<template>
  <div class="app-container">
    <!-- <div class="box-card-header-title" style="margin-bottom: 10px;">{{ $t("Account Management List") }}</div> -->
    <div class="filter-container">
      <SearchForm v-model="searchQuery" />
      <el-row class="filter-container" type="flex" justify="space-between">
        <el-col>
          <el-button type="primary" @click="handleFilter()">{{ $t('Search') }}</el-button>
          <el-button type="primary" @click="handleReset">{{ $t('Reset') }}</el-button>
        </el-col>
      </el-row>
    </div>
    <div style="flex: 1; justify-self: flex-end; margin: 12px; text-align: right;">
      <el-button type="success" class="full-width-sm " @click="onUpdate" icon="el-icon-plus">
        {{ $t('Add New Account') }}
      </el-button>
    </div>
    <el-table :key="tableKey" v-loading="isLoading" :data="datatable" border fit highlight-current-row
      style="width: 100%; margin-top: 20px;">
      <el-table-column type="index" width="55" align="center" :label="$t('No.')" />
      <el-table-column v-for="column in tableColumns" :key="column.label" :label="$t(translateCode + column.label)"
        :align="column.align" :prop="column.prop" :width="column.width" :min-width="column.minWidth">
        <template v-slot="scope">
          <div v-if="column.prop === 'wallet'">
            {{ formatWalletAmount(scope.row.wallet) }} {{ $store.state.app.currency }}
          </div>
          <div v-else-if="column.prop === 'is_active'">
            <el-switch v-model="scope.row.is_active" :active-value="1" :inactive-value="0"
              @change="handleStatusChange(scope.row)" />
          </div>
          <span v-else>
            {{ getNestedValue(scope.row, column.prop) }}
          </span>
        </template>
      </el-table-column>
      <el-table-column :label="$t(translateCode + 'table.operate')" align="center" min-width="150">
        <template slot-scope="scope">
          <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; align-items: center;">
            <el-button size="mini" type="primary" @click="handleModify(scope.row)">
              {{ $t('Modify') }}
            </el-button>
            <el-button size="mini" type="warning" @click="handleAssign(scope.row)">
              {{ $t('Change Password') }}
            </el-button>
            <el-button size="mini" type="danger" @click="handleDelete(scope.row)">
              {{ $t('Delete') }}
            </el-button>
          </div>
        </template>
      </el-table-column>

    </el-table>
    <Pagination :total="pagination.total" :page.sync="pagination.current_page" :page-size.sync="pageSize"
      @handle-size-change="handleSizeChange" @fetch-data="getRoleData" />

    <modify :data="selectData" :show.sync="dialogControl.modifyVisible" :lists="roleList"
      @success="getRoleData(pagination.current_page)" />
    <add-form :show.sync="dialogControl.addVisible" :lists="roleList" @closed="getRoleData"
      @success="getRoleData(pagination.current_page)" />
    <reset-password :show.sync="dialogControl.resetVisible" :data="selectData" @success="getRoleData" />
  </div>
</template>
<script>
import SearchForm from '@/views/back-office/admin-account/components/search.vue'
import { getAccountAdminList, deleteAccount } from '@/api/account'
import Modify from '@/views/back-office/admin-account/components/modify.vue'
import { getRole } from '@/api/role-permission'
import AddForm from '@/views/back-office/admin-account/components/add.vue'
import ResetPassword from '@/views/back-office/admin-account/components/reset-password.vue';
import Pagination from '@/components/PaginationCom'
import { DEFAULT_PAGE_SIZE } from '@/constants';
import { updateAccount } from '@/api/account'

export default {
  name: 'AdminAccount',
  components: { ResetPassword, AddForm, Modify, SearchForm, Pagination },
  data() {
    return {
      translateCode: 'backOffice.adminAccount.',
      pageSize: DEFAULT_PAGE_SIZE,
      pagination: { total: 0, current_page: 1 },
      searchQuery: {
        username: {
          value: '',
          label: this.$t('Username'),
          type: 'input',
          span: 4,
        },
        status: {
          type: 'select',
          label: this.$t('Status'),
          optionValue: [
            {
              label: this.$t('backOffice.adminAccount.option.enable'),
              value: 1
            },
            {
              label: this.$t('backOffice.adminAccount.option.disable'),
              value: 0
            }
          ],
          value: '',
          span: 2,
        },
      },
      tableKey: 0,
      isLoading: false,
      selectData: null,
      agentList: [],
      roleList: [],
      dialogControl: {
        modifyVisible: false,
        addVisible: false,
        resetVisible: false
      },
      datatable: [],
      tableColumns: [
        {
          label: 'table.username',
          align: 'center',
          prop: 'account',
          width: 200,
          sortable: true
        },
        {
          label: 'table.fullName',
          align: 'center',
          prop: 'name',
          width: 200,
          sortable: true
        },
        {
          label: 'table.status',
          align: 'center',
          prop: 'is_active',
          width: 150,
          sortable: true
        },
        {
          label: 'table.position',
          align: 'center',
          prop: 'account_role.name',
          width: 150,
          sortable: true
        },
        {
          label: 'table.lastLoginTime',
          align: 'center',
          prop: 'login_at',
          width: 200,
          sortable: true
        },
        {
          label: 'table.lastLoginIP',
          align: 'center',
          prop: 'login_ip',
          width: 200,
          sortable: true
        }
      ]
    }
  },
  mounted() {
    this.getRoleData()
    this.fetchData()
  },
  methods: {
    getNestedValue(obj, path) {
      return path.split('.').reduce((o, key) => (o ? o[key] : ''), obj)
    },
    fetchData() {
      const params = {
        currency: this.$store.state.app.currency
      }
      getRole(params).then(response => {
        if (response.status === 0) {
          this.roleList = response.data.lists
        }
      })
    },
    getStatusLabel(data) {
      if (data === 1) {
        return this.$t('Active')
      } else {
        return this.$t('Inactive')
      }
    },
    handleModify(data) {
      this.dialogControl.modifyVisible = true
      this.selectData = data
    },
    handleAssign(data) {
      this.dialogControl.resetVisible = true
      this.selectData = data
    },
    getRoleData(page) {
      this.isLoading = true
      const params = {
        currency: this.$store.state.app.currency,
        account: this.searchQuery.username.value,
        is_active: this.searchQuery.status.value,
        page,
        paginate: this.pageSize
      }
      getAccountAdminList(params).then(response => {
        if (response.status === 0) {
          this.datatable = response.data.lists;
          this.pagination = response.data;
        }
      }).finally(() => {
        this.isLoading = false
      })
    },
    formatWalletAmount(wallet) {
      return Number(wallet?.main_amount ?? 0).toFixed(2)
    },
    onUpdate() {
      this.dialogControl.addVisible = true
    },
    handleDelete(row) {
      const accountId = row.id;
      this.$confirm(this.$t('ConfirmDelete'), this.$t('Warning'), {
        confirmButtonText: this.$t('Confirm'),
        cancelButtonText: this.$t('Cancel'),
        type: 'warning'
      }).then(() => {
        this.isLoading = true;

        return deleteAccount(accountId)
          .then(response => {
            if (response.status === 0) {
              this.$message({
                type: 'success',
                message: this.$t('Delete Successfully')
              });
              this.getRoleData();
            } else {
              this.$message({
                type: 'error',
                message: response.msg || this.$t('DeleteFailed') || 'Delete failed'
              });
            }
          })
          .catch(error => {
            console.error('Delete API Error:', error);
            this.$message({
              type: 'error',
              message: this.$t('Network Error') || 'Network Error'
            });
          })
          .finally(() => {
            this.isLoading = false;
          });

      }).catch(action => {
        if (action === 'cancel') {
          this.$message({
            type: 'info',
            message: this.$t('Cancelled')
          });
        }
      });
    },
    handleStatusChange(row) {
      const newStatus = row.is_active;
      const oldStatus = newStatus === 1 ? 0 : 1;
      const actionText = newStatus === 1
        ? this.$t('enable')
        : this.$t('disable');
      const confirmationMessage = this.$t('Are you sure you want to') + actionText + this.$t('this row?', {
        action: actionText
      });
      this.$confirm(
        confirmationMessage,
        this.$t('Warning'),
        {
          confirmButtonText: this.$t('Yes'),
          cancelButtonText: this.$t('No'),
          type: 'warning'
        }
      ).then(() => {
        const payload = {
          currency: this.$store.state.app.currency,
          is_active: newStatus
        };

        this.isLoading = true;

        updateAccount(payload, row.id).then(res => {
          if (res.status === 0) {
            this.$message({
              message: this.$t('Update Successfully'),
              type: 'success'
            });
          } else {
            row.is_active = oldStatus;
            this.$message({
              message: res.msg || this.$t('Update Failed'),
              type: 'error'
            });
          }
        }).catch(err => {
          console.error(err);
          row.is_active = oldStatus;
          this.$message({
            message: this.$t('Network Error'),
            type: 'error'
          });
        }).finally(() => {
          this.isLoading = false;
        });

      }).catch(() => {
        row.is_active = oldStatus;
        this.$message({
          type: 'info',
          message: this.$t('Cancelled')
        });
      });
    },

    handleFilter() {
      this.searchQuery.username.value = this.searchQuery.username.value.trim()
      this.getRoleData(1)
    },
    handleReset() {
      this.searchQuery.username.value = ''
      this.searchQuery.status.value = ''
      this.getRoleData(1)
    },
    handleSizeChange(val) {
      this.pageSize = val
      this.getRoleData(1)
    },

  }
}
</script>

<style>
@media (max-width: 768px) {
  .full-width-sm {
    width: 100% !important;
  }
}

.right-buttons {
  text-align: right;
}
</style>
