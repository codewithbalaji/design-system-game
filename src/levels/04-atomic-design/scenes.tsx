import type { LevelScenes } from "@/game/types";
import { ConceptVisual } from "./ConceptVisual";
import { Fix } from "./Fix";
import { FivePages } from "./FivePages";
import { Simulation } from "./Simulation";
import { Struggle } from "./Struggle";
import { pages, pagesText } from "./content";
import { driftedLook, sharedLook } from "./pieces";

const Before = () => (
  <Simulation label={pagesText.label} description={pagesText.describe(0)}>
    <FivePages
      looks={pages.map((page, index) =>
        driftedLook(index, page.messyLabel, []),
      )}
    />
  </Simulation>
);

const After = () => (
  <Simulation
    label={pagesText.label}
    description={pagesText.describe(pages.length)}
  >
    <FivePages looks={pages.map(() => sharedLook("rounded"))} />
  </Simulation>
);

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before,
  After,
};
