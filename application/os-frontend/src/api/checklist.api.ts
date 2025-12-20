import { http } from "./http";
import type { ChecklistItem } from "../types/checklist";

export async function getChecklistItems(): Promise<ChecklistItem[]> {
  const { data } = await http.get("/checklist-items");
  return data;
}
