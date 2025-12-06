<template>
  <el-dropdown trigger="click" class="international" @command="handleSetCurrency">
    <div> {{ select() }} </div>
    <el-dropdown-menu slot="dropdown">
      <el-dropdown-item
        v-for="(currency, index) in currencies"
        :key="index"
        :command="currency.code"
      >
        {{ currency.currency_name }}
      </el-dropdown-item>
    </el-dropdown-menu>
  </el-dropdown>
</template>

<script>

export default {
  name: 'CurrencySelect',
  computed: {
    currencies() {
      console.log('currencies:', this.$store.state.app.currencies)
      return this.$store.state.app.currencies
    },
    selectedCurrency() {
      return this.$store.state.app.currency
    }
  },
  watch: {
    selectedCurrency(newVal, oldVal) {
      if (newVal !== oldVal) {
        window.location.reload()
      }
    }
  },
  methods: {
    async handleSetCurrency(ccy) {
      await this.$store.dispatch('app/setCurrency', ccy)
    },
    select() {
      const result = this.currencies.find(({ code }) => code === this.selectedCurrency)
      return result ? result.currency_name : null
    }
  }
}

</script>
