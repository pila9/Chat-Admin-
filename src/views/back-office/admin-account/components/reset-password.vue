<template>
  <div>
    <el-dialog :title="$t(translateCode + 'form.updatePassword')" :visible="show" width="30%"
      @update:visible="$emit('update:show', $event)">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="right" label-width="150px"
        style="width: 100%; padding: 20px 20px 0px 20px">
        <el-form-item :label="$t('Password')" prop="password" :class="'form-item'">
          <el-input v-model="temp.password" :type="passwordType">
            <template #suffix>
              <svg-icon :icon-class="passwordType === 'password' ? 'eye' : 'eye-open'" class="eye-icon"
                @click="togglePasswordVisibility" />
            </template>
          </el-input>
        </el-form-item>

        <el-form-item :label="$t('Confirm Password')" prop="password_confirmation" :class="'form-item'">
          <el-input v-model="temp.password_confirmation" :type="confirmPasswordType">
            <template #suffix>
              <svg-icon :icon-class="confirmPasswordType === 'password' ? 'eye' : 'eye-open'" class="eye-icon"
                @click="toggleConfirmPasswordVisibility" />
            </template>
          </el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" :loading="loading" @click="handleSubmit">
          {{ $t('common.resetPassword') }}
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { resetPassword } from '@/api/account'

export default {
  name: 'ResetPassword',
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
      translateCode: 'memberManagement.memberList.',

      temp: {
        password: '',
        password_confirmation: ''
      },
      passwordType: 'password',
      confirmPasswordType: 'password',
      loading: false,
    }
  },
  computed: {
    rules() {
      return {
        password: [{
          required: true,
          message: this.$t('Password is required'),
          trigger: 'blur'
        },
          {
            min: 6,
            max: 12,
            message: this.$t('Please enter 6-12 characters'),
            trigger: 'blur'
          }],
        password_confirmation: [{
          required: true,
          message: this.$t('Confirm password is required'),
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
      }
    },
    currencies() {
      return this.$store.state.app.currencyList
    }
  },
  watch: {
    show(val) {
      if (val) {
        this.$nextTick(() => {
          if (this.$refs.dataForm) {
            this.$refs.dataForm.clearValidate();
          }
        });
      }
    }
  },
  methods: {
    handleSubmit() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          this.temp.id = this.data.id
          this.temp.currency = this.$store.state.app.currency
          resetPassword(this.temp).then((res) => {
            if (res.status === 0) {
              this.$message.success(this.$t('Update Successfully'))
              this.$emit('update:show', false)
              this.$emit('success')
            } else if (res.status === -2) {
              this.$message.error(this.$t(res.data.password[0]))
            } else {
              this.$message.error(this.$t(res.message))
            }
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    toggleConfirmPasswordVisibility() {
      this.confirmPasswordType = this.confirmPasswordType === 'password' ? 'text' : 'password'
    },
    togglePasswordVisibility() {
      this.passwordType = this.passwordType === 'password' ? 'text' : 'password'
    }
  }
}
</script>

