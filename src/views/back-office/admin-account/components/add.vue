<template>
  <div>
    <el-dialog :title="$t('Add New Account Admin')" :visible="show" width="40%" custom-class="responsive-dialog"
      :before-close="closed" @open="openDialog" @update:visible="$emit('update:show', $event)">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="top" style="width: 100%;">
        <el-form-item style="margin-bottom: 5px" :label="$t('Username')" prop="account">
          <el-input v-model="temp.account" />
        </el-form-item>
        <el-form-item style="margin-bottom: 5px" :label="$t('Full Name')" prop="name">
          <el-input v-model="temp.name" />
        </el-form-item>
        <el-form-item style="margin-bottom: 5px" :label="$t('Password')" prop="password">
          <el-input v-model="temp.password" show-password />
        </el-form-item>
        <el-form-item style="margin-bottom: 5px" :label="$t('Confirm Password')" prop="password_confirmation">
          <el-input v-model="temp.password_confirmation" show-password />
        </el-form-item>
        <el-form-item style="margin-bottom: 5px" :label="$t('Position')" prop="account_role_id">
          <el-select v-model="temp.account_role_id" :placeholder="$t('Select')" style="width: 100%">
            <el-option v-for="item in lists" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" :loading="loading" @click="handleSubmit">{{ data && data.id ? $t('Update') :
          $t('Submit') }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { createAccount, updateAccount } from '@/api/account'

export default {
  name: 'AddForm',
  props: {
    show: {
      type: Boolean,
      default: false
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
      rules: {
        account: [{
          required: true,
          message: this.$t('Please enter 6-12 characters of letters or numbers'),
          trigger: 'blur'
        }],
        password: [{
          required: true,
          message: this.$t('Both password fields are required!'),
          trigger: 'blur'
        }],
        account_role_id: [{
          required: true,
          message: this.$t('Please select a position'),
          trigger: 'change'
        }],
        password_confirmation: [{
          required: true,
          message: this.$t('Both password fields are required!'),
          trigger: 'blur'
        },
        {
          validator: (rule, value, callback) => {
            if (value !== this.temp.password) {
              callback(new Error(this.$t('The two passwords do not match!')))
            } else {
              callback()
            }
          },
          trigger: 'blur'
        }]
      },
      temp: {
        account: '',
        name: '',
        password: '',
        password_confirmation: '',
        account_role_id: ''
      },
      loading: false
    }
  },
  methods: {
    openDialog() {
      this.temp = {
        account: '',
        name: '',
        password: '',
        password_confirmation: '',
        account_role_id: ''
      }
      this.$nextTick(() => {
        if (this.$refs['dataForm']) {
          this.$refs['dataForm'].clearValidate()
        }
      })
    }, handleSubmit() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.loading = true

          const submitPromise = this.data && this.data.id
            ? updateAccount(this.temp, this.temp.id)
            : createAccount(this.temp);
          this.temp.currency = this.$store.state.app.currency
          this.clearServerErrors();
          submitPromise.then(response => {
            if (response.status === 0) {
              this.$message.success(this.data && this.data.id ? this.$t('Update successfully') : this.$t('Create successfully'))
              this.$emit('success')
              this.$emit('update:show', false)
            } else if (response.status === -2 && response.data) {
              const errors = response.data;
              let firstErrorMessage = '';

              for (const field in errors) {
                if (errors.hasOwnProperty(field) && Array.isArray(errors[field]) && errors[field].length > 0) {
                  const errorMessage = errors[field][0];
                  const formField = this.$refs['dataForm'].fields.find(f => f.prop === field);

                  if (formField) {
                    formField.validateState = 'error';
                    formField.validateMessage = errorMessage;
                  }

                  if (!firstErrorMessage) {
                    firstErrorMessage = errorMessage;
                  }
                }
              }
              this.$message.error(firstErrorMessage || this.$t(response.message) || 'Validation failed.')

            } else {
              this.$message.error(this.$t(response.message) || 'An unknown error occurred.')
            }
          }).catch(error => {
            console.error('API Error:', error);
            this.$message.error('A network error occurred.')
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    clearServerErrors() {
      if (this.$refs['dataForm'] && this.$refs['dataForm'].fields) {
        this.$refs['dataForm'].fields.forEach(field => {
          if (field.validateState === 'error') {
            field.validateMessage = '';
            field.validateState = '';
          }
        });
      }
    },
    closed() {
      this.temp.account = ''
      this.temp.name = ''
      this.temp.account_role_id = ''
      this.$emit('success')
      this.$emit('update:show', false)
      this.$refs['dataForm'] && this.$refs['dataForm'].resetFields()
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
