<template>
  <el-form :model="localQuery" label-position="top" label-width="120px" :inline="true" class="search-form">
    <div v-for="(search, key) in localQuery" :key="key"
      style="display: inline-block; margin-right: 10px; width: 200px;">

      <el-form-item :label="$t(search.label || 'system.announcement.search.' + key)" :prop="key"
        :style="{ marginBottom: '10px' }">

        <el-select v-if="search.type === 'select'" v-model="localQuery[key].value" placeholder="Select" filterable
          clearable style="width: 100%;" @change="emitUpdate">
          <el-option v-for="item in search.optionValue" :key="item[search.optionValueKey || 'value']"
            :label="item[search.optionLabelKey || 'label']" :value="item[search.optionValueKey || 'value']" />
        </el-select>

        <el-input v-else v-model="localQuery[key].value" class="filter-item" :placeholder="search.label"
          @input="emitUpdate" />

      </el-form-item>
    </div>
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
