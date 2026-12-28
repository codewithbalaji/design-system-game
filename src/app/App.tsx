import { Route, Routes } from "react-router";
import { GameProvider } from "@/game/state/GameContext";
import type { LevelEntry } from "@/game/types";
import { Home } from "@/pages/Home";
import { LevelMap } from "@/pages/LevelMap";
import { LevelPlayer } from "@/pages/LevelPlayer";
import { NotFound } from "@/pages/NotFound";
import { Settings } from "@/pages/Settings";
import { AppErrorBoundary } from "./AppErrorBoundary";
import { AppLayout } from "./AppLayout";

export function App({ levels }: { levels: LevelEntry[] }) {
  return (
    <AppErrorBoundary>
      <GameProvider levels={levels}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="levels" element={<LevelMap />} />
            <Route path="level/:id" element={<LevelPlayer />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </GameProvider>
    </AppErrorBoundary>
  );
}
