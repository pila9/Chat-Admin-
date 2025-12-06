<template>
  <el-button
    v-waves
    class="custom-button"
    :icon="icon"
    :size="size"
    :style="computedStyle"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <slot>{{ label }}</slot>
  </el-button>
</template>

<script>
import variables from '@/styles/variables.scss'
import waves from '@/directive/waves'

export default {
  name: 'BaseButton',
  directives: { waves },
  props: {
    label: {
      type: String,
      default: 'Button'
    },
    icon: {
      type: String,
      default: ''
    },
    size: {
      type: String,
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    },
    customStyle: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      variables
    }
  },
  computed: {
    computedStyle() {
      return {
        '--btn-bg': this.customStyle.background,
        '--btn-text': this.customStyle.color,
        '--btn-border': this.customStyle.border?.replace('1px solid ', ''),
        '--btn-hover': this.customStyle.buttonHover,
        '--btn-active': this.customStyle.buttonActive,
        '--btn-hover-text': this.customStyle.buttonHoverText
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.custom-button {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--btn-bg);
  color: var(--btn-text);
  border: 1px solid var(--btn-border);

  &:hover:not(:disabled) {
    background-color: var(--btn-hover);
    color: var(--btn-hover-text);
  }

  &:active:not(:disabled) {
    background-color: var(--btn-active);
    color: var(--btn-hover-text);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
}
</style>
