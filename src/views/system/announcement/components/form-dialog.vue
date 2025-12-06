<template>
  <div>
    <el-dialog :title="$t(translateCode + (data && data.id ? 'form.updateAnnouncement' : 'form.createAnnouncement'))"
      :visible="show" width="40%" custom-class="responsive-dialog" :before-close="closed" @open="openDialog"
      @update:visible="$emit('update:show', $event)">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="top" style="width: 100%;">
        <el-form-item style="margin-bottom: 5px" :label="$t('Type')" prop="type">
          <el-select v-model="temp.type" placeholder="Select" style="width: 100%">
            <el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item style="margin-bottom: 5px" prop="level">
          <el-button-group>
            <el-button v-for="lang in language" :key="lang.key" size="mini"
              :type="selectedLanguage === lang.key ? 'primary' : 'default'" style="margin: 5px 5px 4px 4px;"
              @click="handleClick(lang.key)">
              {{ lang.value }}
            </el-button>
          </el-button-group>

          <div v-if="selectedLanguage" style="margin-top: 10px;">
            <el-input v-model="languageContents[selectedLanguage]" :placeholder="`${selectedLanguage}`" rows="3"
              type="textarea" />
          </div>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleSubmit">
          {{ data && data.id ? $t('Update') : $t('Add') }}
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { createAnnouncement, updateAnnouncement } from '@/api/announcement'

export default {
  name: 'FormDialog',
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
      translateCode: 'system.announcement.',
      rules: {
      },
      temp: {
        type: 'Information'
      },
      selectedLanguage: 'en-US',
      languageContents: {},
      typeOptions: [
        {
          label: this.$t('Information'),
          value: 0
        },
        {
          label: this.$t('Member'),
          value: 1
        }
      ],
      language: [
        { key: 'en-US', value: 'English', locale: 'en' }, // English
        { key: 'zh-TW', value: '繁體中文', locale: 'hk' }, // Traditional Chinese
        { key: 'zh-CN', value: '简体中文', locale: 'hk' }, // Simplified Chinese
        { key: 'th', value: 'ภาษาไทย', locale: 'th' }, // Thai
        { key: 'jp', value: '日本語', locale: 'jp' }, // Japanese
        { key: 'hi', value: 'हिंदी', locale: 'hi' }, // Hindi (India)
        { key: 'fr', value: 'Français', locale: 'fr' }, // French
        { key: 'id', value: 'Bahasa Indonesia', locale: 'id' }, // Indonesia
        { key: 'ko', value: '한국어', locale: 'ko' }, // Korean
        { key: 'ms', value: 'Bahasa Melayu', locale: 'ms' }, // Malaysia
        { key: 'ur', value: 'اردو', locale: 'ur' }, // Urdu (Parkistan)
        { key: 'pt', value: 'Português', locale: 'pt' }, // Portuguese
        { key: 'ru', value: 'Русский', locale: 'ru' }, // Russia
        { key: 'tl', value: 'Filipino', locale: 'tl' } // Philippines
      ],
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
      if (this.data && this.data.id) {
        this.temp.type = this.data.type
        this.languageContents = this.data.content || {}
      } else {
        this.temp = {
          type: 0
        }
        this.languageContents = {}
      }
      this.selectedLanguage = 'en-US'
      if (!(this.selectedLanguage in this.languageContents)) {
        this.$set(this.languageContents, this.selectedLanguage, '')
      }
    },

    handleClick(languageKey) {
      this.selectedLanguage = languageKey

      if (!(languageKey in this.languageContents)) {
        this.$set(this.languageContents, languageKey, '')
      }
    },
    handleSubmit() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          if (this.data && this.data.id) {
            this.temp.currency = this.$store.state.app.currency
            const body = {
              ...this.temp,
              content: {
                ...this.languageContents
              }
            }
            updateAnnouncement(body, this.data.id).then(response => {
              if (response.status === 0) {
                this.$message.success(this.$t('Update Successfully'))
              } else {
                this.$message.error(response.message)
              }
            }).finally(() => {
              this.loading = false
              this.$emit('success')
              this.$emit('update:show', false)
            })
          } else {
            this.temp.currency = this.$store.state.app.currency
            const body = {
              ...this.temp,
              content: {
                ...this.languageContents
              }
            }
            createAnnouncement(body).then(response => {
              if (response.status === 0) {
                this.$message.success(this.$t('Create Successfully'))
              } else {
                this.$message.error(this.$t(response.message))
              }
            }).finally(() => {
              this.loading = false
              this.$emit('success')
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
