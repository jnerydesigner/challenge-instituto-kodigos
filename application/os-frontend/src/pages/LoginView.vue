<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth.store";
import { loginApi } from "../api/auth.api";
import Input from "../components/Input.vue";
import ButtonSubmit from "../components/ButtonSubmit.vue";

const router = useRouter();
const auth = useAuthStore();

const email = ref("");
const password = ref("");
const loading = ref(false);
const error = ref<string | null>(null);

async function onSubmit() {
  error.value = null;
  loading.value = true;
  try {
    const res = await loginApi(email.value, password.value);
    auth.setToken(res.accessToken);
    router.push("/work-orders");
  } catch (e: any) {
    error.value = "Falha no login. Verifique email/senha.";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div
    class="min-h-screen flex items-center justify-center p-6 bg-[#030712] relative overflow-hidden font-['Outfit',_sans-serif]"
  >
    <!-- Elementos decorativos de fundo -->
    <div
      class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"
    ></div>
    <div
      class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse [animation-delay:2s]"
    ></div>

    <div class="w-full max-w-md relative z-10 transition-all duration-500">
      <!-- Card principal com glassmorphism avançado -->
      <div
        class="bg-gray-900/40 backdrop-blur-xl rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 p-10 relative overflow-hidden group"
      >
        <!-- Brilho interno sutil -->
        <div
          class="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"
        ></div>

        <!-- Ícone de cadeado estilizado -->
        <div class="flex justify-center mb-8">
          <div
            class="relative group-hover:scale-110 transition-transform duration-500"
          >
            <div
              class="absolute inset-0 bg-blue-500/20 blur-xl rounded-full"
            ></div>
            <div
              class="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3"
            >
              <svg
                class="w-8 h-8 text-white -rotate-3"
                width="32"
                height="32"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                stroke-width="1.5"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
            </div>
          </div>
        </div>

        <!-- Header -->
        <div class="text-center mb-10">
          <h1
            class="text-4xl font-extrabold text-white mb-3 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
          >
            Acesse sua conta
          </h1>
          <p class="text-gray-400 font-medium">
            Bem-vindo de volta! Explore o sistema.
          </p>
        </div>

        <!-- Formulário -->
        <form class="space-y-6" @submit.prevent="onSubmit">
          <!-- Email -->
          <Input
            v-model="email"
            label="Endereço de Email"
            type="email"
            placeholder="exemplo@email.com"
            required
          >
            <template #icon>
              <svg
                class="w-5 h-5"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206"
                />
              </svg>
            </template>
          </Input>

          <!-- Senha -->
          <Input
            v-model="password"
            label="Sua Senha"
            type="password"
            placeholder="••••••••"
            required
          >
            <template #icon>
              <svg
                class="w-5 h-5"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </template>
          </Input>

          <!-- Mensagem de erro -->
          <transition
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="transform -translate-y-2 opacity-0"
            enter-to-class="transform translate-y-0 opacity-100"
          >
            <div
              v-if="error"
              class="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex items-center gap-3"
            >
              <div class="p-1.5 bg-red-500/20 rounded-full">
                <svg
                  class="w-4 h-4 text-red-400"
                  width="16"
                  height="16"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clip-rule="evenodd"
                  />
                </svg>
              </div>
              <p class="text-sm font-medium text-red-300">{{ error }}</p>
            </div>
          </transition>

          <!-- Botão de submit -->
          <ButtonSubmit :loading="loading" class="cursor-pointer">
            Entrar no Sistema
            <template #icon>
              <svg
                class="w-5 h-5 group-hover/btn:translate-x-1 transition-transform"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </template>
          </ButtonSubmit>
        </form>

        <!-- Links adicionais -->
        <div class="mt-10 flex flex-col items-center gap-4">
          <a
            href="#"
            class="text-sm font-medium text-gray-400 hover:text-blue-400 transition-colors"
          >
            Esqueceu sua senha?
          </a>
          <div class="h-[1px] w-full bg-white/5"></div>
          <p class="text-sm text-gray-500 font-medium">
            Ainda não tem acesso?
            <a
              href="#"
              class="text-blue-400 hover:text-blue-300 hover:underline underline-offset-4 transition-all"
            >
              Solicitar cadastro
            </a>
          </p>
        </div>
      </div>
    </div>
  </div>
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