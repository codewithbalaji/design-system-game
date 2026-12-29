import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SceneExtras, SceneLayout } from "./SceneLayout";

it("orders instructions, scene, controls, then what the shell adds", () => {
  const { container } = render(
    <SceneExtras value={<button>Hint</button>}>
      <SceneLayout
        instructions={<p>Do this</p>}
        scene={<p>Plank</p>}
        controls={<button>Check</button>}
      />
    </SceneExtras>,
  );
  expect(container).toHaveTextContent(/^Do thisPlankCheckHint$/);
  expect(screen.getByText("Hint")).toBeVisible();
});
