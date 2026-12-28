import { Slider } from "@/design-system/components";
import type { ScaleSliderProps } from "./types";

/** "16px" and "50%", but "3 days". */
const withUnit = (value: number, unit: string) =>
  /^(%|px|rem|em|ch|ms|s|x)?$/.test(unit)
    ? `${value}${unit}`
    : `${value} ${unit}`;

/** The position of the scale value closest to `value`. */
function closest(scale: number[], value: number) {
  return scale.reduce(
    (best, candidate, index) =>
      Math.abs(candidate - value) < Math.abs((scale[best] ?? Infinity) - value)
        ? index
        : best,
    0,
  );
}

/**
 * When to use: to let the player feel the effect of a value on the scene. Pass
 * `scale` to show how it feels to pick from a set of tokens instead.
 */
export function ScaleSlider({
  label,
  value,
  onValueChange,
  unit = "",
  scale,
  min = 0,
  max = 100,
  step = 1,
}: ScaleSliderProps) {
  if (!scale) {
    return (
      <Slider
        label={label}
        value={value}
        onValueChange={onValueChange}
        min={min}
        max={max}
        step={step}
        valueText={withUnit(value, unit)}
      />
    );
  }

  const index = closest(scale, value);
  return (
    <Slider
      label={label}
      value={index}
      onValueChange={(next) => {
        const chosen = scale[next];
        if (chosen !== undefined) onValueChange(chosen);
      }}
      min={0}
      max={scale.length - 1}
      valueText={withUnit(scale[index] ?? value, unit)}
    />
  );
}
