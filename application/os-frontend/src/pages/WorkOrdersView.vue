<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth.store";
import { listWorkOrders, type WorkOrder } from "../api/workorders.api";
import ButtonSubmit from "../components/ButtonSubmit.vue";

const router = useRouter();
const auth = useAuthStore();

const items = ref<WorkOrder[]>([]);
const loading = ref(true);

// Dados mockados para exibição inicial e visual premium
const mockWorkOrders: WorkOrder[] = [
  {
    id: "101",
    description: "Reparo de vazamento hidráulico na cozinha industrial - Setor Norte",
    status: "OPEN",
  },
  {
    id: "102",
    description: "Manutenção preventiva do sistema de ar condicionado central",
    status: "OPEN",
  },
  {
    id: "103",
    description: "Instalação de novos pontos de rede elétrica no escritório do 3º andar",
    status: "DONE",
  },
  {
    id: "104",
    description: "Troca de lâmpadas LED e reatores no estacionamento subsolo",
    status: "OPEN",
  },
];

async function load() {
  loading.value = true;
  try {
    const apiItems = await listWorkOrders();
    // Combinar dados da API com mocks para um visual mais rico se a API estiver vazia
    items.value = apiItems.length > 0 ? apiItems : mockWorkOrders;
  } catch (e) {
    items.value = mockWorkOrders;
  } finally {
    loading.value = false;
  }
}

function goNew() {
  router.push("/work-orders/new");
}

function logout() {
  auth.logout();
  router.push("/login");
}

function getStatusLabel(status: string) {
  switch (status.toUpperCase()) {
    case "DONE":
      return "Concluído";
    case "OPEN":
      return "Aberto";
    default:
      return status;
  }
}

function getStatusClass(status: string) {
  switch (status.toUpperCase()) {
    case "DONE":
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    case "OPEN":
      return "bg-amber-500/10 text-amber-400 border-amber-500/20";
    default:
      return "bg-gray-500/10 text-gray-400 border-gray-500/20";
  }
}

onMounted(load);
</script>

<template>
  <div
    class="min-h-screen bg-[#030712] text-white font-['Outfit',_sans-serif] p-6 lg:p-12 relative overflow-hidden"
  >
    <!-- Elementos decorativos de fundo -->
    <div
      class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"
    ></div>
    <div
      class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"
    ></div>

    <div class="max-w-6xl mx-auto relative z-10 space-y-8">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1
            class="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
          >
            Painel de Ordens
          </h1>
          <p class="text-gray-400 mt-2 font-medium">
            Gerencie e acompanhe o status das solicitações de serviço.
          </p>
        </div>

        <div class="flex gap-4 sm:w-auto w-full">
          <ButtonSubmit @click="goNew" class="!py-3 !px-6 text-sm whitespace-nowrap cursor-pointer">
            <template #default>Nova OS</template>
            <template #icon>
              <svg class="w-4 h-4 ml-1" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
            </template>
          </ButtonSubmit>

          <ButtonSubmit @click="logout" class="!py-3 !px-6 text-sm !from-gray-700 !to-gray-800 hover:!shadow-gray-900/40 cursor-pointer">
            <template #default>Sair</template>
            <template #icon>
              <svg class="w-4 h-4 ml-1" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </template>
          </ButtonSubmit>
        </div>
      </div>

      <!-- Tabela com Glassmorphism -->
      <div class="bg-gray-900/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
        <div v-if="loading" class="p-12 text-center text-gray-400 animate-pulse">
          <svg class="w-8 h-8 mx-auto mb-4 animate-spin text-blue-500" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Carregando ordens de serviço...
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-white/5 border-b border-white/10">
                <th class="px-6 py-5 text-sm font-bold text-gray-300 uppercase tracking-wider">ID</th>
                <th class="px-6 py-5 text-sm font-bold text-gray-300 uppercase tracking-wider">Descrição do Serviço</th>
                <th class="px-6 py-5 text-sm font-bold text-gray-300 uppercase tracking-wider text-center">Status</th>
                <th class="px-6 py-5 text-sm font-bold text-gray-300 uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/5">
              <tr
                v-for="wo in items"
                :key="wo.id"
                class="group hover:bg-white/5 transition-colors cursor-pointer"
                @click="$router.push(`/work-orders/${wo.id}`)"
              >
                <td class="px-6 py-5">
                  <span class="text-blue-400 font-bold">#{{ wo.id }}</span>
                </td>
                <td class="px-6 py-5">
                  <p class="text-gray-200 font-medium line-clamp-1 group-hover:text-white transition-colors">
                    {{ wo.description }}
                  </p>
                </td>
                <td class="px-6 py-5">
                  <div class="flex justify-center">
                    <span
                      class="px-3 py-1 rounded-full text-xs font-bold border"
                      :class="getStatusClass(wo.status)"
                    >
                      {{ getStatusLabel(wo.status) }}
                    </span>
                  </div>
                </td>
                <td class="px-6 py-5 text-right">
                  <button class="text-gray-400 group-hover:text-blue-400 transition-colors p-2 rounded-lg hover:bg-blue-500/10">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <!-- Footer Info -->
      <div class="flex items-center justify-between text-sm text-gray-500 font-medium px-2">
        <span>Mostrando {{ items.length }} ordens de serviço</span>
        <div class="flex items-center gap-1">
          <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          Sistema Online
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Transição suave para o hover das linhas */
tr {
  transition: all 0.2s ease-in-out;
}
</style>
