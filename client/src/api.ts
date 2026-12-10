import { Item } from "./types";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export async function getItems(): Promise<Item[]> {
  const res = await fetch(`${API_URL}/api/items`);
  if (!res.ok) {
    throw new Error("Failed to load items from API");
  }
  return res.json();
}

export async function addItem(newItem: {
  name: string;
  type: string;
  subtype: string;
  cost: number;
  cycleTime: number;
  UPC: number;
  desc: string;
}): Promise<Item> {
  const res = await fetch(`${API_URL}/api/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newItem)
  });

  if (!res.ok) {
    throw new Error("Failed to add item");
  }

  return res.json();
}
