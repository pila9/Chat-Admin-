<template>
  <div>
    <el-dialog :title="$t('Add New Whitelist')" :visible="show" custom-class="responsive-dialog" :before-close="closed"
      @open="openDialog" @update:visible="$emit('update:show', $event)">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="top" style="width: 100%;">
        <el-form-item style="margin-bottom: 5px" :label="$t('Whitelist IP')" prop="ip">
          <IpAddressInput v-model="temp.segments" ref="ipInput"/>
        </el-form-item>
        <el-form-item style="margin-bottom: 5px" :label="$t('Description')" prop="description">
          <el-input v-model="temp.description" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleSubmit">{{ $t('Submit') }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>

import { updateMaintenance } from '@/api/maintenance'
import IpAddressInput from '@/components/InputIPAddress/index.vue'

export default {
  name: 'MaintenanceFormDialog',
  components: { IpAddressInput },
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
      rules: {
      },
      isValidIP: true,
      temp: {
        segments: ["", "", "", ""],
        ip: '',
        description: ''
      },
      selectedLanguage: 'en-US',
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
      console.log('openDialog:', this.data, this.temp)
      this.temp = { ...this.data }
    },
    handleSubmit() {
      const isValid = this.$refs.ipInput.validateAndSubmit();
      this.$refs['dataForm'].validate((valid) => {
        if (valid && isValid) {
          this.loading = true
          this.temp.currency = this.$store.state.app.currency
          const maxId = Math.max(...this.data.config.allow_ips.map(ip => ip.id)) || 0
          const newData = {
            id: maxId + 1,
            is_active: 1,
            ip: this.temp.segments.join('.'),
            description: this.temp.description
          }

          const newParams = {
            config: this.data.config,
            currency: this.$store.state.app.currency,
            is_active: this.data.is_active
          }

          updateMaintenance(newParams, this.data.id).then(response => {
            if (response.status === 0) {
              this.data.config.allow_ips.push(newData)
              this.$message.success(this.$t('Create successfully'))
            } else {
              this.$message.error(response.message)
            }
          }).finally(() => {
            this.loading = false
            this.$emit('closed')
            this.$emit('update:show', false)
          })
        }
      })
    },
    closed() {
      this.temp = {}
      this.$emit('update:show', false)
      this.$refs['dataForm'].resetFields()
    }
  }
}
</script>
<style lang="scss">
.el-dialog__body {
  padding-top: 0px;
  padding-bottom: 10px;
}

@media screen and (max-width: 600px) {
  .responsive-dialog {
    width: 90%;
  }
}

@media screen and (min-width: 600px) {
  .responsive-dialog {
    width: 40% !important;
  }
}
</style>
