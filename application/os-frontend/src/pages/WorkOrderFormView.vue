<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import type { ChecklistItem } from "../types/checklist";
import {
  createWorkOrder,
  getWorkOrder,
  updateWorkOrder,
  uploadWorkOrderPhoto,
} from "../api/workorders.api";
import { getChecklistItems } from "../api/checklist.api";
import ButtonSubmit from "../components/ButtonSubmit.vue";

const route = useRoute();
const router = useRouter();

const isEdit = computed(() => typeof route.params.id === "string");
const workOrderId = computed(() => route.params.id as string);

const description = ref("");
const checklistItems = ref<ChecklistItem[]>([]);
const checklistState = ref<Record<string, boolean>>({});

const photoFile = ref<File | null>(null);
const photoPreview = ref<string | null>(null);

const saving = ref(false);
const message = ref<string | null>(null);

function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement;
  const file = input.files?.[0] ?? null;
  photoFile.value = file;

  if (photoPreview.value) URL.revokeObjectURL(photoPreview.value);
  photoPreview.value = file ? URL.createObjectURL(file) : null;
}

function buildChecklistPayload() {
  const payload: { checklistItemId: string; checked: boolean }[] = [];

  for (let i = 0; i < checklistItems.value.length; i++) {
    const it = checklistItems.value[i]!;

    payload.push({
      checklistItemId: it.id,
      checked: !!checklistState.value[it.id],
    });
  }

  return payload;
}

async function loadChecklist() {
  checklistItems.value = await getChecklistItems();

  const init: Record<string, boolean> = {};
  for (let i = 0; i < checklistItems.value.length; i++) {
    const item = checklistItems.value[i];
    if (!item) continue;

    init[item.id] = false;
  }

  checklistState.value = init;
}

async function loadWorkOrderIfEdit() {
  if (!isEdit.value) return;

  const wo = await getWorkOrder(workOrderId.value);
  description.value = wo.description ?? "";

  // se backend retornar checklist marcado, preencher
  // exemplo esperado: wo.checklist = [{ checklistItemId, checked }]
  if (Array.isArray(wo.checklist)) {
    const map: Record<string, boolean> = { ...checklistState.value };
    for (let i = 0; i < wo.checklist.length; i++) {
      const c = wo.checklist[i];
      map[c.checklistItemId] = !!c.checked;
    }
    checklistState.value = map;
  }
}

async function onSave() {
  message.value = null;

  // validações mínimas (front)
  if (!description.value || description.value.trim().length < 10) {
    message.value = "Descrição deve ter pelo menos 10 caracteres.";
    return;
  }

  saving.value = true;
  try {
    const checklist = buildChecklistPayload();

    if (!isEdit.value) {
      const created = await createWorkOrder({
        description: description.value,
        checklist,
      });

      // upload da foto depois de criar OS (mais simples)
      if (photoFile.value) {
        await uploadWorkOrderPhoto(created.id, photoFile.value);
      }

      router.push(`/work-orders/${created.id}`);
      message.value = "OS criada com sucesso!";
    } else {
      await updateWorkOrder(workOrderId.value, {
        description: description.value,
        checklist,
      });

      if (photoFile.value) {
        await uploadWorkOrderPhoto(workOrderId.value, photoFile.value);
      }

      message.value = "OS atualizada com sucesso!";
    }
  } catch (e: any) {
    message.value = "Erro ao salvar. Tente novamente.";
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  await loadChecklist();
  await loadWorkOrderIfEdit();
});
</script>

<template>
  <div class="p-6 max-w-3xl mx-auto space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-xl font-semibold">
        {{ isEdit ? `Editar OS #${workOrderId}` : "Nova OS" }}
      </h1>

      <button
        class="border rounded-md px-3 py-2"
        @click="$router.push('/work-orders')"
      >
        Voltar
      </button>

      <ButtonSubmit
      class="cursor-pointer"
      @click="$router.push('/work-orders')"
      />
    </div>

    <div class="border rounded-xl p-4 space-y-4">
      <div>
        <label class="text-sm font-medium">Descrição das atividades</label>
        <textarea
          v-model="description"
          class="w-full border rounded-md p-2 min-h-[120px]"
          placeholder="Descreva as atividades realizadas..."
        />
        <p class="text-xs opacity-70 mt-1">
          Mínimo recomendado: 10 caracteres.
        </p>
      </div>

      <div>
        <div class="text-sm font-medium mb-2">Checklist</div>
        <div class="space-y-2">
          <label
            v-for="item in checklistItems"
            :key="item.id"
            class="flex items-center gap-2 border rounded-md p-2"
          >
            <input type="checkbox" v-model="checklistState[item.id]" />
            <span>{{ item.title }}</span>
          </label>
        </div>
      </div>

      <div>
        <div class="text-sm font-medium mb-2">Foto (comprovação)</div>
        <input
          type="file"
          accept="image/png,image/jpeg"
          @change="onFileChange"
        />

        <div v-if="photoPreview" class="mt-3">
          <img :src="photoPreview" class="max-h-64 rounded-lg border" />
        </div>
      </div>

      <p v-if="message" class="text-sm">{{ message }}</p>

      <button
        class="border rounded-md px-4 py-2"
        :disabled="saving"
        @click="onSave"
      >
        {{ saving ? "Salvando..." : "Salvar" }}
      </button>
    </div>
  </div>
</template>
