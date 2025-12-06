<template>
  <div class="login-container">
    <div class="wrap">
      <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="login-form" auto-complete="on"
        label-position="left">

        <div class="title-container">
          <h3 class="title">
            {{ $t('Welcome Back!') }}
          </h3>
        </div>

        <el-form-item prop="username">
          <span class="svg-container">
            <svg-icon icon-class="user" />
          </span>
          <el-input ref="username" v-model="loginForm.username" :placeholder="$t('login.username')" name="username"
            type="text" tabindex="1" auto-complete="on" @input="errorText = ''" />
        </el-form-item>

        <el-form-item prop="password">
          <span class="svg-container">
            <svg-icon icon-class="password" />
          </span>
          <el-input :key="passwordType" ref="password" v-model="loginForm.password" :type="passwordType"
            :placeholder="$t('login.password')" name="password" tabindex="2" auto-complete="on"
            @input="errorText = ''" />
          <span class="show-pwd" @click="showPwd">
            <svg-icon :icon-class="passwordType === 'password' ? 'eye' : 'eye-open'" />
          </span>
        </el-form-item>

        <el-form-item prop="captchaCode">
          <div style="display: flex; align-items: center; width: 100%;">
            <el-input v-model="loginForm.captchaCode" :placeholder="$t('login.captchaCode')" name="captcha"
              style="flex: 1; margin-right: 10px;" />
            <div style="display: flex; align-items: center;">
              <img :src="captchaImage" alt="captcha"
                style="cursor: pointer; height: 40px; border: 1px solid #ccc; margin-right: 8px;" @click="getCaptcha">
              <i class="el-icon-refresh-right"
                style="cursor: pointer; font-size: 20px; color:#889aa4; margin-right: 10px" title="Refresh Captcha"
                @click="getCaptcha" />
            </div>
          </div>
        </el-form-item>
        <div v-show="errorText.length > 0" style="color: #F56C6C; margin-bottom: 20px;">{{ errorText }}</div>
        <el-button :loading="loading" type="primary" style="width:100%;margin-bottom:30px;" @click="handleLogin">
          {{ $t('login.login') }}
        </el-button>
      </el-form>
    </div>
  </div>
</template>

<script>
import Cookies from 'js-cookie'
import request from '@/utils/request'

export default {
  name: 'Login',

  data() {
    const validatePassword = (rule, value, callback) => {
      if (value.length < 6) {
        callback(new Error(this.$t('login.passwordLength')))
      } else {
        callback()
      }
    }

    const validateCaptcha = (rule, value, callback) => {
      if (!value) {
        callback(new Error(this.$t('login.requiredCaptcha')))
      } else {
        callback()
      }
    }

    return {
      errorText: '',
      loginForm: {
        username: '',
        password: '',
        captchaKey: '',
        captchaCode: ''
      },
      loginRules: {
        password: [{ required: true, trigger: 'blur', validator: validatePassword }],
        captchaCode: [{ required: true, trigger: 'blur', validator: validateCaptcha }]
      },
      loading: false,
      passwordType: 'password',
      redirect: undefined,
      captchaImage: ''
    }
  },

  created() {
    this.getCaptcha()
  },

  methods: {
    showPwd() {
      this.passwordType = this.passwordType === 'password' ? '' : 'password'
      this.$nextTick(() => {
        this.$refs.password.focus()
      })
    },

    getCaptcha() {
      request({
        url: '/captcha',
        method: 'get'
      }).then(({ data }) => {
        this.loginForm.captchaKey = data.captchaKey
        this.captchaImage = data.captchaImageContent
      }).catch(error => {
        this.loading = false
        console.error('Failed to fetch captcha:', error)
      })
    },
    handleLogin() {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.loading = true
          this.$store.dispatch('user/login', this.loginForm).then((res) => {
            if (res.status === 0) {
              this.$router.push({ path: this.redirect || '/' })
              Cookies.set('username', this.loginForm.username)
              this.loading = false
            } else {
              this.loading = false
              this.getCaptcha();
              this.errorText = res.message;
              this.loginForm.username = '';
              this.loginForm.password = '';
              this.loginForm.captchaCode = '';
            }
          }).catch(() => {
            this.loading = false
            this.getCaptcha()
          })
        } else {
          console.log('error submit!!')
          this.getCaptcha()
          return false
        }
      })
    }
  }
}
</script>

<style lang="scss">
$bg: #283443;
$light_gray: #333333;
$cursor: #333333;

@supports (-webkit-mask: none) and (not (cater-color: $cursor)) {
  .login-container .el-input input {
    color: $cursor;
  }
}

/* reset element-ui css */
.login-container {
  background-image: url('../../assets/images/login-bg.png');
  background-repeat: no-repeat;
  background-position-x: center;
  background-position-y: center;

  .el-input {
    display: inline-block;
    height: 47px;
    width: 81%;

    input {
      background: transparent;
      border: 0px;
      -webkit-appearance: none;
      border-radius: 0px;
      padding: 12px 5px 12px 15px;
      color: $light_gray;
      height: 47px;
      caret-color: $cursor;

      &:-webkit-autofill {
        // box-shadow: 0 0 0px 1000px #d7d7d7 inset !important;
        -webkit-text-fill-color: #333333 !important;
        margin: 4px;
        margin-bottom: 5px;
        border-radius: 5px;
      }
    }
  }

  .el-form-item {
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgb(0 0 0 / 3%);
    border-radius: 5px;
    color: #454545;
  }
}
</style>

<style lang="scss" scoped>
$bg: #2d3a4b;
$dark_gray: #889aa4;
$light_gray: #333333;

.login-container {
  min-height: 100%;
  width: 100%;
  background-color: $bg;
  overflow: hidden;

  .login-form {
    position: relative;
    width: 450px;
    max-width: 100%;
    padding: 160px 35px 0;
    margin: 0 auto;
    overflow: hidden;
  }

  .tips {
    font-size: 14px;
    color: #fff;
    margin-bottom: 10px;

    span {
      &:first-of-type {
        margin-right: 16px;
      }
    }
  }

  .svg-container {
    padding: 6px 5px 6px 15px;
    color: $dark_gray;
    vertical-align: middle;
    width: 30px;
    display: inline-block;
  }

  .title-container {
    position: relative;

    .title {
      font-size: 20px;
      color: $light_gray;
      margin: 0px auto 40px auto;
      text-align: center;
      font-weight: bold;
    }
  }

  .show-pwd {
    position: absolute;
    right: 10px;
    top: 7px;
    font-size: 16px;
    color: $dark_gray;
    cursor: pointer;
    user-select: none;
  }

  .wrap {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100dvh;
    padding-bottom: 150px;
    padding-right: 400px;
  }

  @media screen and (max-width: 940px) {
    .wrap {
      padding-bottom: 150px;
      padding-right: 300px;
    }
  }

  @media screen and (max-width: 600px) {
    .wrap {
      padding-bottom: 150px;
      padding-right: 100px;
    }
  }

  @media screen and (max-width: 400px) {
    .wrap {
      padding-bottom: 150px;
      padding-right: 0px;
    }
  }
}
</style>
