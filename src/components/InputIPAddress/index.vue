<template>
  <div class="ip-input-container">
    <div class="ip-input-fields">
      <template v-for="(segment, index) in segments">
        <input :ref="'input-' + index" type="text" :value="segment" @input="onInput($event, index)"
          @keydown.right="moveFocus($event, index, 'right')" @keydown.left="moveFocus($event, index, 'left')"
          @keydown.delete="onDelete($event, index)" placeholder="0" maxlength="3" />
        <span v-if="index < 3" :key="'dot-' + index" class="dot">.</span>
      </template>
    </div>

    <p v-if="submitted && !isValid" class="error">
      {{ $t('Invalid IP Address') }}: {{ fullIp }}
    </p>
  </div>
</template>

<script>
export default {
  name: "IpAddressInput",
  props: {
    value: {
      type: Array,
      default: () => ["", "", "", ""],
    }
  },
  data() {
    return {
      segments: [...this.value],
      submitted: false,
      ipRegex: /^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$/,
    };
  },
  watch: {
    value(newVal) {
      this.segments = [...newVal];
      this.submitted = false;
    }
  },
  computed: {
    fullIp() {
      return this.segments.join(".");
    },
    isValid() {
      const allSegmentsFilled = this.segments.every(s => s.length > 0);
      return this.ipRegex.test(this.fullIp) && allSegmentsFilled;
    },
  },
  methods: {
    validateAndSubmit() {
      this.submitted = true;
      return this.isValid;
    },

    onInput(event, index) {
      let value = event.target.value;
      value = value.replace(/[^0-9]/g, "");
      let num = parseInt(value, 10);
      if (num > 255) {
        value = "255";
      }

      this.submitted = false;

      this.$set(this.segments, index, value);
      this.$emit('input', this.segments);

      if (value.length === 3 && index < 3) {
        this.$refs[`input-${index + 1}`][0].focus();
      }
    },

    onDelete(event, index) {
      const input = event.target;
      if (input.selectionStart === 0 && index > 0) {
        event.preventDefault();
        this.$refs[`input-${index - 1}`][0].focus();

        const prevInput = this.$refs[`input-${index - 1}`][0];
        this.$nextTick(() => {
          prevInput.selectionStart = prevInput.selectionEnd = prevInput.value.length;
          this.$emit('input', this.segments);
        });
      }
    },

    moveFocus(event, index, direction) {
      const input = event.target;
      if (direction === 'right') {
        if (input.selectionStart === input.value.length && index < 3) {
          this.$refs[`input-${index + 1}`][0].focus();
        }
      } else if (direction === 'left') {
        if (input.selectionStart === 0 && index > 0) {
          this.$refs[`input-${index - 1}`][0].focus();
        }
      }
    }
  },
};
</script>

<style scoped>
.ip-input-container {
  display: flex;
  flex-direction: column;
  max-width: 300px;
}

.ip-input-fields {
  display: flex;
  align-items: center;
}

input {
  width: 40px;
  text-align: center;
  padding: 8px 4px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
  -moz-appearance: textfield;
}

input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.dot {
  font-size: 18px;
  font-weight: bold;
  margin: 0 4px;
  color: #555;
}

.error {
  color: red;
  font-size: 12px;
  margin-top: 8px;
}
</style>

