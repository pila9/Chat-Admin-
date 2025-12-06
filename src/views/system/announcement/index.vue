<template>
  <div class="app-container">
    <div class="box-card-header-title">{{ $t("Announcement List") }}</div>
    <div style="flex: 1; justify-self: flex-end; margin-bottom: 10px; text-align: right;">
      <el-button type="success" size="small" @click="onUpdate" icon="el-icon-plus">
        {{ $t("Create New") }}
      </el-button>
    </div>
    <div class="filter-container">
      <SearchForm v-model="searchQuery" />
    </div>
    <el-table :key="tableKey" v-loading="isLoading" :data="datatable" border fit highlight-current-row
      style="width: 100%; margin-top: 20px;">
      <el-table-column v-for="column in tableColumns" :key="column.label" :label="$t(translateCode + column.label)"
        :align="column.align" :prop="column.prop" :width="column.width" :min-width="column.minWidth">
        <template v-slot="scope">
          <div v-if="column.prop === 'content'">
            {{ getContent(scope.row.content) }}
          </div>
          <div v-else-if="column.prop === 'type_text'">
            <span v-if="scope.row.type_text === 'Information'">
              {{ $t('system.announcement.option.information') }}
            </span>
            <span v-else-if="scope.row.type_text === 'Member'">
              {{ $t('system.announcement.option.member') }}
            </span>
            <span v-else>
              {{ scope.row[column.prop] }}
            </span>
          </div>
          <span v-else>
            {{ scope.row[column.prop] }}
          </span>
        </template>
      </el-table-column>

      <el-table-column :label="$t(translateCode + 'table.status')" align="center" width="100">
        <template v-slot="scope">
          <el-switch v-model="scope.row.is_active" :active-value="1" :inactive-value="0" :disabled="isLoading"
            @change="handleStatusChange(scope.row)" />
        </template>
      </el-table-column>
      <el-table-column :label="$t(translateCode + 'table.actions')" align="center" width="200">
        <template slot-scope="scope">
          <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; align-items: center;">
            <el-button size="mini" type="primary" @click="handleModify(scope.row)">
              {{ $t('common.modify') }}
            </el-button>
            <el-button size="mini" type="danger" @click="handleDeleteConfirm(scope.row)">
              {{ $t('common.delete') }}
            </el-button>
          </div>
        </template>
      </el-table-column>

    </el-table>
    <Pagination :total="pagination.total" :page.sync="pagination.current_page" :page-size.sync="pageSize"
      @handle-size-change="handleSizeChange" @fetch-data="getRoleData" />
    <form-dialog :show.sync="dialogControl.formVisible" :data="selectData"
      @success="getRoleData(pagination.current_page)" />
  </div>
</template>
<script>
import SearchForm from '@/views/system/announcement/components/search.vue'
import FormDialog from '@/views/system/announcement/components/form-dialog.vue'
import { deleteAnnouncement, getAnnouncement, updateAnnouncement } from '@/api/announcement';
import Pagination from '@/components/PaginationCom';
import { DEFAULT_PAGE_SIZE } from '@/constants';

export default {
  name: 'AnnouncementManagement',
  components: { FormDialog, SearchForm, Pagination },
  data() {
    return {
      translateCode: 'system.announcement.',
      pageSize: DEFAULT_PAGE_SIZE,
      pagination: { total: 0, current_page: 1 },
      searchQuery: {
        type: {
          type: 'select',
          optionValue: [
            {
              label: this.$t('All'),
              value: ''
            },
            {
              label: this.$t('Information'),
              value: 0
            },
            {
              label: this.$t('Member'),
              value: 1
            }
          ],
          value: '',
          span: 24,
          sm: 8
        },
        language: {
          type: 'select',
          optionValue: [
            { key: 'en-US', value: 'English', locale: 'en' },
            { key: 'zh-TW', value: '繁體中文', locale: 'hk' },
            { key: 'zh-CN', value: '简体中文', locale: 'hk' },
            { key: 'th', value: 'ภาษาไทย', locale: 'th' },
            { key: 'jp', value: '日本語', locale: 'jp' },
            { key: 'hi', value: 'हिंदी', locale: 'hi' },
            { key: 'fr', value: 'Français', locale: 'fr' },
            { key: 'id', value: 'Bahasa Indonesia', locale: 'id' },
            { key: 'ko', value: '한국어', locale: 'ko' },
            { key: 'ms', value: 'Bahasa Melayu', locale: 'ms' },
            { key: 'ur', value: 'اردو', locale: 'ur' },
            { key: 'pt', value: 'Português', locale: 'pt' },
            { key: 'ru', value: 'Русский', locale: 'ru' },
            { key: 'tl', value: 'Filipino', locale: 'tl' }
          ],
          value: 'en-US',
          optionValueKey: 'key',
          optionLabelKey: 'value',
          span: 24,
          sm: 8
        },
        status: {
          type: 'select',
          optionValue: [
            {
              label: this.$t('All'),
              value: 2
            },
            {
              label: this.$t('Enabled'),
              value: 1
            },
            {
              label: this.$t('Disabled'),
              value: 0
            }
          ],
          value: 2,
          span: 24,
          sm: 8
        }
      },
      tableKey: 0,
      isLoading: false,
      selectData: null,
      agentList: [],
      dialogControl: {
        formVisible: false,
        modifyVisible: false
      },
      datatable: [],
      tableColumns: [
        {
          label: 'table.content',
          prop: 'content',
          sortable: true
        },
        {
          label: 'table.type',
          align: 'center',
          prop: 'type_text',
          width: 200,
          sortable: true
        }
      ]
    }
  },
  watch: {
    searchQuery: {
      handler() {
        this.getRoleData(1)
      },
      deep: true
    }
  },
  mounted() {
    this.getRoleData(1)
  },
  methods: {
    handleStatusChange(row) {
      const newStatus = row.is_active;
      const statusText = newStatus === 1
        ? (this.$t('Enable'))
        : (this.$t('Disable'));

      const confirmMessage = `${this.$t('Are you sure you want to')} ${statusText} ${this.$t('this announcement?')}`;

      this.$confirm(confirmMessage, this.$t('Warning'), {
        confirmButtonText: this.$t('OK'),
        cancelButtonText: this.$t('Cancel'),
        type: 'warning'
      }).then(() => {
        this.updateStatus(row, newStatus);
      }).catch(() => {
        row.is_active = newStatus === 1 ? 0 : 1;
        this.$message({
          type: 'info',
          message: this.$t('Action cancelled')
        });
      });
    },
    updateStatus(row, status) {
      this.isLoading = true;
      const id = row.id;
      const payload = {
        currency: this.$store.state.app.currency,
        is_active: status
      };
      updateAnnouncement(payload, id)
        .then(response => {
          if (response.status === 0) {
            this.$message.success(this.$t('Status updated successfully'));
          } else {
            row.is_active = status === 1 ? 0 : 1;
            this.$message.error($t(response.message) || (this.$t('common.Failed to update status')));
          }
        })
        .catch(error => {
          row.is_active = status === 1 ? 0 : 1;
          this.$message.error(this.$t('An unexpected error occurred'));
        })
        .finally(() => {
          this.isLoading = false;
        });
    },

    handleModify(data) {
      this.dialogControl.formVisible = true
      this.selectData = data
    },

    handleDeleteConfirm(data) {
      this.$confirm(this.$t('Are you sure you want to delete ?'), this.$t('Confirmation'), {
        confirmButtonText: this.$t('OK'),
        cancelButtonText: this.$t('Cancel'),
        type: 'warning'
      }).then(() => {
        this.isLoading = true
        const id = data.id
        const params = {
          currency: this.$store.state.app.currency
        }
        deleteAnnouncement(params, id).then(response => {
          if (response.status === 0) {
            this.$message.success(this.$t('Delete successfully'))
            this.getRoleData(parseInt(this.pagination.current_page))
          }
        }).finally(() => {
          this.isLoading = false
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: this.$t('Delete canceled')
        })
      })
    },

    getRoleData(page) {
      this.isLoading = true
      const params = {
        currency: this.$store.state.app.currency,
        type: this.searchQuery.type.value,
        page: page,
        paginate: this.pageSize,
      }
      if (this.searchQuery.status.value !== 2) {
        params.is_active = this.searchQuery.status.value
      }

      getAnnouncement(params).then(response => {
        if (response.status === 0) {
          this.pagination = response.data;
          this.datatable = response.data.lists.map(item => ({
            ...item,
            is_active: item.is_active !== undefined && item.is_active !== null ? parseInt(item.is_active) : 0
          }));
        }
      }).finally(() => {
        this.isLoading = false
      })
    },
    getContent(content) {
      if (content) {
        return content[this.searchQuery.language.value] || '-'
      }
      return this.searchQuery.language.value
    },
    onUpdate() {
      this.dialogControl.formVisible = true
      this.selectData = {}
    },
    handleFilter() {
      console.log(this.searchQuery)
      this.getRoleData(1)
    },
    handleSizeChange(val) {
      this.pageSize = val
      this.getRoleData(1)
    },

    handleReset() {
      this.searchQuery.type.value = '';
      this.searchQuery.language.value = 'en-US';
      this.searchQuery.status.value = 2;
      this.getRoleData(1)
    }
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
