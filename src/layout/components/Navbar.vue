<template>
  <div class="navbar">
    <hamburger id="hamburger-container" :is-active="sidebar.opened" class="hamburger-container"
      @toggleClick="toggleSideBar" />

    <breadcrumb id="breadcrumb-container" class="breadcrumb-container" />

    <div class="right-menu">
      <template>
        <lang-select class="right-menu-item hover-effect" />
      </template>
      <template>
        <currency-select class="right-menu-item hover-effect" />
      </template>
      <div class="right-menu-item">
        {{ name }}
      </div>
      <el-dropdown class="avatar-container right-menu-item hover-effect" trigger="click">
        <div class="avatar-wrapper">
          <img :src="avatar + '?imageView2/1/w/80/h/80'" class="user-avatar">
          <i class="el-icon-caret-bottom" />
        </div>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item @click.native="showChangePasswordDialog">
            {{ $t('Change Password') }}
          </el-dropdown-item>
          <el-dropdown-item divided @click.native="logout">
            <span style="display:block;">{{ $t('Log Out') }}</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>

      <el-dialog :title="$t('Change Password')" :visible.sync="passwordDialogVisible" width="25%"
        :close-on-click-modal="false">
        <el-form ref="passwordForm" label-position="top" :model="passwordForm" :rules="passwordRules"
          label-width="120px">
          <el-form-item :label="$t('New Password')" prop="password">
            <el-input v-model="passwordForm.password" type="password" show-password
              :placeholder="$t('Enter New Password')" />
          </el-form-item>
          <el-form-item :label="$t('Confirm Password')" prop="password_confirmation">
            <el-input v-model="passwordForm.password_confirmation" type="password" show-password
              :placeholder="$t('Enter Confirm Password')" />
          </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="passwordDialogVisible = false">
            {{ $t('Cancel') }}
          </el-button>
          <el-button type="primary" :loading="passwordLoading"
            :disabled="!passwordForm.password && !passwordForm.password_again" @click="handleChangePassword">
            {{ $t('Confirm') }}
          </el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Cookies from 'js-cookie'
import Breadcrumb from '@/components/Breadcrumb'
import Hamburger from '@/components/Hamburger'
import LangSelect from '@/components/LangSelect'
import { changePassword } from '@/api/self-password'
import CurrencySelect from '@/components/CurrencySelect/index.vue'
import { getAccountProfile } from '@/api/role-permission'
import { getMenu } from '@/api/role-permission'

export default {
  components: {
    CurrencySelect,
    Breadcrumb,
    Hamburger,
    LangSelect
  },
  data() {
    const validatePassword = (rule, value, callback) => {
      if (value === '') {
        callback(new Error(this.$t('dashboard.enterPassword')))
      } else if (value.length < 6) {
        callback(new Error(this.$t('managementAccount.adminAccount.passwordAtLeast6Characters')))
      } else {
        if (this.passwordForm.password_confirmation !== '') {
          this.$refs.passwordForm.validateField('password_confirmation')
        }
        callback()
      }
    }
    const validatePasswordAgain = (rule, value, callback) => {
      if (value === '') {
        callback(new Error(this.$t('enterPasswordAgain')))
      } else if (value !== this.passwordForm.password) {
        callback(new Error(this.$t('Passwords do not match')))
      } else {
        callback()
      }

    }

    return {
      avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
      username: '',
      passwordDialogVisible: false,
      passwordLoading: false,
      passwordForm: {
        password: '',
        password_confirmation: '',
        currency: 'USDT'
      },
      passwordRules: {
        password: [
          { required: true, validator: validatePassword, trigger: 'blur' }
        ],
        password_again: [
          { required: true, validator: validatePasswordAgain, trigger: 'blur' }
        ]
      },
      isLoading: false,
      name: ''

    }
  },
  computed: {
    ...mapGetters([
      'sidebar',
      'device'
    ])
  },
  created() {
    this.username = this.getUsername()
    this.getAdminProfile()
    this.getMenu()
  },
  methods: {
    getUsername() {
      return Cookies.get('username') || ''
    },
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    },

    async logout() {
      await this.$store.dispatch('user/logout')
      Cookies.remove('username')
      this.$router.push(`/login?redirect=${this.$route.fullPath}`)
    },

    showChangePasswordDialog() {
      this.passwordDialogVisible = true
      this.$nextTick(() => {
        this.$refs.passwordForm.resetFields()
      })
    },

    // ... (inside methods: { handleChangePassword() { ... } })

    handleChangePassword() {
      this.$refs.passwordForm.validate(valid => {
        if (valid) {
          this.passwordLoading = true
          changePassword({
            password: this.passwordForm.password,
            password_confirmation: this.passwordForm.password_confirmation,
            currency: this.passwordForm.currency
          })
            .then(response => {
              if (response.status === 0) {
                this.$message({
                  message: this.$t('Change password successfully'),
                  type: 'success'
                })
                this.passwordDialogVisible = false
              } else {
                let errorMessage = response.message || 'An error occurred.'
                if (response.data) {
                  const fieldErrors = Object.values(response.data)
                    .flat()
                    .join('; ')
                  if (fieldErrors) {
                    errorMessage = `${response.message ? response.message + ': ' : ''}${fieldErrors}`
                  }
                }

                this.$message({
                  message: errorMessage,
                  type: 'error',
                  duration: 5000
                })
              }
            })
            .catch(error => {
              console.error('Change password error:', error)
              this.$message({
                message: this.$t('alertModal.networkError'),
                type: 'error'
              })
            })
            .finally(() => {
              this.passwordLoading = false
            })
        }
      })
    },
    getAdminProfile() {
      this.isLoading = true
      const params = {
        currency: this.$store.state.app.currency
      }
      getAccountProfile(params).then(response => {
        if (response.status === 0) {
          this.name = response.data.name
        }
      }).finally(() => {
        this.isLoading = false
      })
    },
    getMenu() {
      this.isLoading = true
      const params = {
        currency: this.$store.state.app.currency
      }
      getMenu(params).then(response => {
        if (response.status === 0) {
          this.$store.dispatch('app/setMenu', response.data)
        }
      }).finally(() => {
        this.isLoading = false
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0,21,41,.08);

  .hamburger-container {
    line-height: 46px;
    height: 100%;
    float: left;
    cursor: pointer;
    transition: background .3s;
    -webkit-tap-highlight-color:transparent;

    &:hover {
      background: rgba(0, 0, 0, .025)
    }
  }

  .breadcrumb-container {
    float: left;
  }

  .right-menu {
    float: right;
    height: 100%;
    line-height: 50px;

    &:focus {
      outline: none;
    }

    .right-menu-item {
      display: inline-block;
      padding: 0 8px;
      height: 100%;
      font-size: 18px;
      color: #5a5e66;
      vertical-align: text-bottom;

      &.hover-effect {
        cursor: pointer;
        transition: background .3s;

        &:hover {
          background: rgba(0, 0, 0, .025)
        }
      }
    }

    .avatar-container {
      margin-right: 30px;

      .avatar-wrapper {
        margin-top: 5px;
        position: relative;

        .user-avatar {
          cursor: pointer;
          width: 40px;
          height: 40px;
          border-radius: 10px;
        }

        .el-icon-caret-bottom {
          cursor: pointer;
          position: absolute;
          right: -20px;
          top: 25px;
          font-size: 12px;
        }
      }
    }
  }
}
</style>
