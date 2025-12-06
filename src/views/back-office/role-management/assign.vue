<template>
  <div class="app-container">
    <el-row :gutter="10" style="align-items: center; margin-bottom: 12px;">
      <el-col :span="8">
        <span>{{ $t('Role Name') }}: </span> <span style="font-weight: bold;">{{ roleName }}</span>
      </el-col>
    </el-row>
    <div class="container" style="margin-bottom: 10px;">
      <el-button type="primary" size="small" @click="setPermission(true)">
        {{ $t('backOffice.roleManagement.selectAll') }}
      </el-button>
      <el-button type="info" size="small" @click="setPermission(false)">
        {{ $t('backOffice.roleManagement.deselectAll') }}
      </el-button>
    </div>

    <div v-loading="loading" class="container" style="width: 50%; padding: 20px; border: 1px solid #eee;">
      <el-tree :data="treeData" show-checkbox node-key="name" :props="defaultProps" default-expand-all
        ref="permissionTree">
        <template v-slot="{ data }">
          <span class="custom-tree-node">
            {{ $t('backOffice.roleManagement.permission.' + data.label) }}
          </span>
        </template>
      </el-tree>
    </div>

    <div class="container" style="margin-top: 20px">
      <el-row type="flex" justify="start">
        <el-button @click="backToRole">{{ $t('Back') }}</el-button>
        <el-button type="success" @click="handleUpdateRolePermissions">
          {{ $t('Update') }}
        </el-button>
      </el-row>
    </div>
  </div>
</template>

<script>
import { getPermissionMenus, getRoleData, updateAdminRole } from '@/api/role-permission'

export default {
  data() {
    return {
      treeData: [],
      selectPermission: [],
      defaultProps: {
        children: 'children',
        label: 'label'
      },
      roleRes: null,
      loading: false,
      roleName: '',
    }
  },
  mounted() {
    this.fetchData()
  },
  methods: {
    async fetchData() {
      const params = {
        currency: this.$store.state.app.currency
      }

      try {
        this.loading = true
        const [menuRes, roleRes] = await Promise.all([
          getPermissionMenus(params),
          getRoleData(params, this.$route.params.id)
        ]).finally(async () => {
          this.loading = false
        })

        if (menuRes.status === 0 && roleRes.status === 0) {
          this.selectPermission = roleRes.data.permissions || []
          this.roleRes = roleRes.data
          this.roleName = roleRes.data.name || 'Role Not Found'
          const tree = this.buildTree(menuRes.data)
          this.treeData = tree
          this.$nextTick(() => {
            this.setInitialChecks()
          })
        }
      } catch (error) {
        console.error('fetchData error:', error)
      }
    },

    buildTree(modules) {
      const map = {}
      const roots = []

      modules.forEach(item => {
        map[item.name] = {
          ...item,
          label: item.name,
          children: []
        }
      })

      modules.forEach(item => {
        if (item.parent && map[item.parent]) {
          map[item.parent].children.push(map[item.name])
        } else {
          roots.push(map[item.name])
        }
      })

      return roots
    },

    setInitialChecks() {
      if (this.$refs.permissionTree) {
        this.$refs.permissionTree.setCheckedKeys(this.selectPermission)
      }
    },

    setPermission(value) {
      if (this.$refs.permissionTree) {
        if (value) {
          const allKeys = this.getNodesKeys(this.treeData)
          this.$refs.permissionTree.setCheckedKeys(allKeys)
        } else {
          this.$refs.permissionTree.setCheckedKeys([])
        }
      }
    },

    getNodesKeys(nodes, keys = []) {
      nodes.forEach(node => {
        keys.push(node.name)
        if (node.children && node.children.length > 0) {
          this.getNodesKeys(node.children, keys)
        }
      })
      return keys
    },
    getCheckedPermissions() {
      const checkedKeys = this.$refs.permissionTree.getCheckedKeys()
      const halfCheckedKeys = this.$refs.permissionTree.getHalfCheckedKeys()
      return [...new Set([...checkedKeys, ...halfCheckedKeys])]
    },

    backToRole() {
      this.$router.push({ name: 'roleManagement' })
    },

    handleUpdateRolePermissions() {
      this.loading = true
      this.roleRes.permissions = this.getCheckedPermissions()

      const payload = {
        ...this.roleRes,
        currency: this.$store.state.app.currency
      }

      updateAdminRole(payload, this.$route.params.id).then(res => {
        if (res.status === 0) {
          this.$message.success('Update successfully')
          this.backToRole();
        } else {
          this.$message.error(res.message)
        }
      }).finally(async () => {
        this.loading = false
      })
    }
  }
}
</script>

<style scoped>
.custom-tree-node {
  font-size: 14px;
}
</style>
