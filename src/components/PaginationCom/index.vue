<template>
  <div class="pagination-container" v-if="total > 0">
    <el-pagination
      @size-change="emitSizeChange"
      @current-change="emitFetchData"
      :page-sizes="pageSizeOptions"
      :page-size="pageSize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total">
    </el-pagination>
    </div>
</template>

<script>
import { PAGE_SIZE_OPTIONS } from '@/constants';

export default {
  name: 'Pagination',
  props: {
    total: {
      required: true,
      type: Number
    },
    page: {
      type: Number,
      default: 1
    },
    pageSize: {
      type: Number,
      default: 10
    }
  },
  data() {
    return {
      pageSizeOptions: PAGE_SIZE_OPTIONS
    }
  },
  methods: {
    emitSizeChange(val) {
      this.$emit('handle-size-change', val)
    },
    emitFetchData(val) {
      this.$emit('fetch-data', val)
    }
  }
}
</script>

<style lang="scss">
  .pagination-container {
    margin-top: 10px;
    padding: 10px 0;
    text-align: right;
    margin-right: -8px;
  }
</style>