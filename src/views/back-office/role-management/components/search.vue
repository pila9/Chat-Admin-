<template>
  <el-form :model="localQuery" label-position="top" label-width="120px">
    <el-row :gutter="10">
      <el-col
        v-for="(search, key) in localQuery"
        :key="key"
        :offset="search.offset || 0"
        :span="search.span || 6"
        :xs="search.xs"
        :sm="search.sm"
        :md="search.md"
        :lg="search.lg"
      >
        <el-form-item :label="$t(search.label || 'memberManagement.memberList.search.' + key)">
          <el-date-picker
            v-if="search.type === 'date-range'"
            v-model="localQuery[key].value"
            type="datetimerange"
            style="width: 100%"
            :start-placeholder="$t('common.startDate')"
            :end-placeholder="$t('common.endDate')"
            value-format="yyyy-MM-dd HH:mm:ss"
            @change="emitUpdate"
          />

          <el-date-picker
            v-else-if="search.type === 'date'"
            v-model="localQuery[key].value"
            type="date"
            placeholder="Pick a day"
            style="width: 100%"
            @change="emitUpdate"
          />

          <el-select
            v-else-if="search.type === 'select'"
            v-model="localQuery[key].value"
            placeholder="Select"
            filterable
            style="width: 100%"
            @change="emitUpdate"
          >
            <el-option
              v-for="item in search.optionValue"
              :key="item[search.optionValueKey || 'value']"
              :label="item[search.optionLabelKey || 'label']"
              :value="item[search.optionValueKey || 'value']"
            />
          </el-select>

          <el-input
            v-else
            v-model="localQuery[key].value"
            class="filter-item"
            :placeholder="search.label"
            @input="emitUpdate"
          />
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script>
export default {
  name: 'SearchForm',
  props: {
    value: {
      type: Object,
      required: true
    },
    agentList: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    localQuery: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    }
  },
  methods: {
    emitUpdate() {
      this.$emit('input', this.localQuery)
    }
  }
}
</script>
