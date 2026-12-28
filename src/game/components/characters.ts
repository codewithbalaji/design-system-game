import type { CharacterId } from "@/game/types";

export const characters: Record<CharacterId, { name: string; role: string }> = {
  mira: { name: "Mira", role: "Product manager" },
  dev: { name: "Dev", role: "Frontend developer" },
  isha: { name: "Isha", role: "Designer" },
  sam: { name: "Sam", role: "User of Plank" },
};
