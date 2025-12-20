import { http } from "./http";

export type WorkOrder = {
  id: string;
  description: string;
  status: "OPEN" | "DONE";
  createdAt?: string;
};

export async function listWorkOrders() {
  const { data } = await http.get("/work-orders");
  return data as WorkOrder[];
}

export async function getWorkOrder(id: string) {
  const { data } = await http.get(`/work-orders/${id}`);
  return data as any; // pode tipar depois
}

export async function createWorkOrder(payload: {
  description: string;
  checklist: { checklistItemId: string; checked: boolean }[];
}) {
  const { data } = await http.post("/work-orders", payload);
  return data as { id: string };
}

export async function updateWorkOrder(
  id: string,
  payload: {
    description: string;
    checklist: { checklistItemId: string; checked: boolean }[];
  }
) {
  await http.patch(`/work-orders/${id}`, payload);
}

export async function uploadWorkOrderPhoto(id: string, file: File) {
  const form = new FormData();
  form.append("file", file);

  const { data } = await http.post(`/work-orders/${id}/photo`, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return data as { url: string };
}
