<template>
  <div>
    <el-dialog :title="$t(translateCode + (data && data.id ? 'form.updateParentAgent' : 'form.addParentAgent'))"
      :visible="show" width="40%" custom-class="responsive-dialog" :before-close="closed" @open="openDialog"
      @update:visible="$emit('update:show', $event)">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="top" style="width: 100%;">
        <el-form-item style="margin-bottom: 5px" :label="$t( translateCode + 'form.jobTitle')" prop="name">
          <el-input v-model="temp.name" />
        </el-form-item>
        <el-form-item style="margin-bottom: 5px" :label="$t( translateCode + 'form.jobLevel')" prop="level">
          <el-input v-model="temp.level" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleSubmit">{{ data && data.id ? $t('Update') : $t('Save') }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { createAdminRole, updateAdminRole } from '@/api/role-permission'

export default {
  name: 'Modify',
  props: {
    show: {
      type: Boolean,
      default: true
    },
    data: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      translateCode: 'backOffice.roleManagement.',
      rules: {
        currency: [{
          required: true,
          message: this.$t('merchantManagement.merchantList.form.error.currencyRequired'),
          trigger: 'blur'
        }]
      },
      temp: {
        name: '',
        level: ''
      },
      loading: true
    }
  },
  computed: {
    currencies() {
      return this.$store.state.app.currencyList
    }
  },
  methods: {
    openDialog() {
      this.temp = { ...this.data }
    },
    handleSubmit() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          if (this.data && this.data.id) {
            this.temp.currency = this.$store.state.app.currency
            updateAdminRole(this.temp, this.temp.id).then(response => {
              if (response.status === 0) {
                this.$message.success(this.$t('Update Successfully'))
              } else {
                this.$message.error(response.message)
              }
            }).finally(() => {
              this.loading = false
              this.$emit('closed')
              this.$emit('update:show', false)
            })
          } else {
            this.temp.currency = this.$store.state.app.currency
            createAdminRole(this.temp).then(response => {
              if (response.status === 0) {
                this.$message.success(this.$t('Create Successfully'))
              } else {
                this.$message.error(response.message)
              }
            }).finally(() => {
              this.loading = false
              this.$emit('closed')
              this.$emit('update:show', false)
            })
          }
        }
      })
    },
    closed() {
      this.temp = { }
      this.$emit('update:show', false)
      this.$refs['dataForm'].resetFields()
    }
  }
}
</script>

<style scoped>
.el-dialog__body {
  padding: 20px;
  padding-top: 5px;
}

</style>
