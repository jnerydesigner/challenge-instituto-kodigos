<script setup lang="ts">
const model = defineModel<string>();

defineProps<{
  label?: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}>();
</script>

<template>
  <div class="space-y-2 text-left">
    <label v-if="label" class="block text-sm font-semibold text-gray-300 ml-1">
      {{ label }}
    </label>
    <div class="relative group/input">
      <span
        v-if="$slots.icon"
        class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-blue-400 transition-colors flex items-center justify-center p-0"
      >
        <slot name="icon"></slot>
      </span>
      <input
        v-model="model"
        :type="type || 'text'"
        :placeholder="placeholder"
        :required="required"
        :class="[
          'w-full pr-4 py-4 bg-gray-800/50 border border-gray-700/50 rounded-2xl text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all outline-none',
          $slots.icon ? 'pl-12' : 'pl-4'
        ]"
      />
    </div>
  </div>
</template>