<template>
  <div class="app-container">
    <!-- <div class="box-card-header-title" style="margin-bottom: 10px;">{{ $t("Role Management List") }}</div> -->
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
        {{ $t('Add New Role') }}
      </el-button>
    </div>
    <el-table :key="tableKey" v-loading="isLoading" :data="datatable" border fit highlight-current-row
      style="width: 100%; margin-top: 20px;">
      <el-table-column type="index" width="50" align="center" :label="$t('No.')" />
      <el-table-column v-for="column in tableColumns" :key="column.label" :label="$t(column.label)"
        :align="column.align" :prop="column.prop" :width="column.width" :min-width="column.minWidth">
        <template v-slot="scope">
          <div v-if="column.prop === 'wallet'">
            {{ formatWalletAmount(scope.row.wallet) }} {{ $store.state.app.currency }}
          </div>
          <div v-else-if="column.prop === 'agent_account'">
            {{ scope.row.agent_account.code }}
          </div>
          <span v-else>
            {{ scope.row[column.prop] }}
          </span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Action')" align="center" min-width="150">
        <template slot-scope="scope">
          <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; align-items: center;">
            <el-button size="mini" type="primary" @click="handleModify(scope.row)">
              {{ $t('Modify') }}
            </el-button>
            <el-button size="mini" type="primary" @click="handleAssign(scope.row)">
              {{ $t('Assign Authority') }}
            </el-button>
          </div>
        </template>
      </el-table-column>

    </el-table>
    <Pagination :total="pagination.total" :page.sync="pagination.current_page" :page-size.sync="pageSize"
      @handle-size-change="handleSizeChange" @fetch-data="getRoleData" />
    <modify :show.sync="dialogControl.modifyVisible" :data="selectData"
      @closed="getRoleData(pagination.current_page)" />
  </div>
</template>
<script>
import { getRole } from '@/api/role-permission'
import Modify from '@/views/back-office/role-management/components/modify.vue';
import Pagination from '@/components/PaginationCom'
import { DEFAULT_PAGE_SIZE } from '@/constants';

export default {
  name: 'RoleManagement',
  components: { Modify, Pagination },
  data() {
    return {
      searchQuery: {
        name: {
          value: '',
          type: 'input',
          label: this.$t('Position'),
        }
      },
      pageSize: DEFAULT_PAGE_SIZE,
      pagination: {
        total: 0,
        current_page: 1,
      },
      tableKey: 0,
      isLoading: false,
      selectData: null,
      agentList: [],
      dialogControl: {
        modifyVisible: false
      },
      datatable: [],
      tableColumns: [
        {
          label: 'Position',
          align: 'center',
          prop: 'name',
          width: 400,
          sortable: true
        },
        {
          label: 'Job Level',
          align: 'center',
          prop: 'level',
          width: 400,
          sortable: true
        }
      ]
    }
  },
  mounted() {
    this.getRoleData(1)
  },
  methods: {
    handleModify(data) {
      this.dialogControl.modifyVisible = true
      this.selectData = data
    },
    handleAssign(data) {
      const id = data.id
      this.$router.push({ name: 'RoleAssignAuth', params: { id } })
    },
    getRoleData(page) {
      this.isLoading = true
      const filterParams = {};
      Object.keys(this.searchQuery).forEach(key => {
        const paramValue = this.searchQuery[key].value;
        if (paramValue) {
          filterParams[key] = paramValue;
        }
      });
      const params = {
        currency: this.$store.state.app.currency,
        page,
        paginate: this.pageSize,
        ...filterParams
      }

      getRole(params).then(response => {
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
      this.dialogControl.modifyVisible = true
      this.selectData = {}
    },
    handleFilter() {
      this.searchQuery.name.value = this.searchQuery.name.value.trim()
      this.getRoleData(1)
    },

    handleSizeChange(val) {
      this.pageSize = val
      this.getRoleData(1)
    },
    handleReset() {
      this.searchQuery.name.value = ''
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
