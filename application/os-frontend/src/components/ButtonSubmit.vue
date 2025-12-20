<script setup lang="ts">
defineProps<{
  loading?: boolean;
  type?: "submit" | "button" | "reset";
}>();
</script>

<template>
  <button
    :type="type || 'submit'"
    class="w-full group/btn relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 rounded-2xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-lg"
    :disabled="loading"
  >
    <!-- Brilho (Shimmer) -->
    <div
      class="absolute inset-0 w-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]"
    ></div>

    <span v-if="!loading" class="relative flex items-center justify-center gap-2">
      <slot>Enviar</slot>
      <slot name="icon"></slot>
    </span>

    <span v-else class="relative flex items-center justify-center gap-3">
      <svg
        class="animate-spin h-5 w-5"
        width="20"
        height="20"
        viewBox="0 0 24 24"
      >
        <circle
          class="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="4"
          fill="none"
        ></circle>
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
      <span>Processando...</span>
    </span>
  </button>
</template>

<style scoped>
@keyframes shimmer {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(50%);
  }
}
</style>