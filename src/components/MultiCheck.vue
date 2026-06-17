<template>
  <div class="check-grid">
    <label v-for="option in options" :key="option" class="check-pill">
      <input
        type="checkbox"
        :value="option"
        :checked="modelValue.includes(option)"
        @change="toggleOption(option)"
      />
      <span>{{ option }}</span>
    </label>
  </div>
</template>

<script setup>
const props = defineProps({
  options: {
    type: Array,
    required: true,
  },
  modelValue: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(['update:modelValue']);

function toggleOption(option) {
  const nextValue = props.modelValue.includes(option)
    ? props.modelValue.filter((item) => item !== option)
    : [...props.modelValue, option];

  emit('update:modelValue', nextValue);
}
</script>
