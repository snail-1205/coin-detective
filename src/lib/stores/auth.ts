import { writable } from "svelte/store";

export const userStore = writable<{ email?: string; admin?: boolean; nickname?: string } | null>(null);
