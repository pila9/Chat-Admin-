<template>
  <div>
    <el-dialog :title="$t((data && data.id ? 'Update Account Admin' : 'Add New Account Admin'))" :visible="show"
      width="40%" custom-class="responsive-dialog" :before-close="closed" @open="openDialog"
      @update:visible="$emit('update:show', $event)">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="top" style="width: 100%;">
        <el-form-item style="margin-bottom: 5px" :label="$t(translateCode + 'form.username')" prop="username">
          <el-input v-model="temp.username" disabled />
        </el-form-item>
        <el-form-item style="margin-bottom: 5px" :label="$t(translateCode + 'form.fullName')" prop="fullname">
          <el-input v-model="temp.fullname" />
        </el-form-item>
        <el-form-item style="margin-bottom: 5px" :label="$t('Position')" prop="position">
          <el-select v-model="temp.position" :placeholder="$t('Select')" style="width: 100%">
            <el-option v-for="item in lists" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleSubmit">{{ data && data.id ? $t('Update') : $t('Submit') }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { updateAccount } from '@/api/account'

export default {
  name: 'Modify',
  props: {
    show: {
      type: Boolean,
      default: true
    },
    lists: {
      type: Array,
      default: () => []
    },
    data: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      translateCode: 'backOffice.adminAccount.',
      rules: {
        username: [{
          required: true,
          message: this.$t('Please enter a username'),
          trigger: 'blur'
        }],
        fullname: [{
          required: true,
          message: this.$t('Please enter a full name'),
          trigger: 'blur'
        }],
        position: [{
          required: true,
          message: this.$t('Please select a position'),
          trigger: 'change'
        }]
      },
      temp: {
        username: '',
        fullname: '',
        position: ''
      },
      loading: true
    }
  },
  methods: {
    openDialog() {
      this.temp.id = this.data?.id || null
      this.temp.username = this.data?.account || ''
      this.temp.fullname = this.data?.name || ''
      this.temp.position = this.data?.account_role?.id || ''
    },
    handleSubmit() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          if (this.data && this.data.id) {
            const requiredPayload = {
              currency: this.$store.state.app.currency,
              name: this.temp.fullname,
              account_role_id: this.temp.position,
            };
            updateAccount(requiredPayload, this.temp.id).then(response => {
              if (response.status === 0) {
                this.$message.success(this.$t('Update successfully'))
                this.$emit('success')
                this.$emit('update:show', false)
              } else {
                this.$message.error(this.$t(response.message))
              }
            }).catch(error => {
              this.$message.error(this.$t(error.message) || 'An error occurred during update.')
            }).finally(() => {
              this.loading = false
            })
          }
        }
      })
    },
    closed() {
      this.temp.id = null
      this.temp.username = ''
      this.temp.fullname = ''
      this.temp.position = ''
      this.$emit('update:show', false)
      if (this.$refs['dataForm']) {
        this.$refs['dataForm'].resetFields()
      }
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
