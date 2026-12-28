import "./noEval";
import { lazy, type ComponentType } from "react";
import { Route, Routes } from "react-router";
import { GameProvider } from "@/game/state/GameContext";
import type { LevelEntry } from "@/game/types";
import { Home } from "@/pages/Home";
import { LevelMap } from "@/pages/LevelMap";
import { LevelPlayer } from "@/pages/LevelPlayer";
import { NotFound } from "@/pages/NotFound";
import { AppErrorBoundary } from "./AppErrorBoundary";
import { AppLayout } from "./AppLayout";

// Pages that most visits don't start with load when they open, to keep the first load small.
const Finish = lazy(() =>
  import("@/pages/Finish").then(({ Finish }) => ({ default: Finish })),
);
const Settings = lazy(() =>
  import("@/pages/Settings").then(({ Settings }) => ({ default: Settings })),
);
const LazyHandbook = lazy(() =>
  import("@/pages/Handbook").then(({ Handbook }) => ({ default: Handbook })),
);

interface AppProps {
  levels: LevelEntry[];
  /** Tests pass their own, to control when it loads. */
  handbook?: ComponentType;
}

export function App({ levels, handbook: Handbook = LazyHandbook }: AppProps) {
  return (
    <AppErrorBoundary>
      <GameProvider levels={levels}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="levels" element={<LevelMap />} />
            <Route path="level/:id" element={<LevelPlayer />} />
            <Route path="handbook" element={<Handbook />} />
            <Route path="finish" element={<Finish />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </GameProvider>
    </AppErrorBoundary>
  );
}
