import { useState } from "react";
import { clamp } from "../utils/math.js";

/**
 * Counter with min/max boundaries and disabled states.
 * Props:
 *  - min (number)
 *  - max (number)
 *  - step (number)
 */
export default function Counter({ min = 0, max = 10, step = 1 }) {
  const [value, setValue] = useState(clamp(min, min, max));

  const canDecrement = value - step >= min;
  const canIncrement = value + step <= max;

  return (
    <div className="inline-flex items-center gap-2 border rounded px-3 py-2">
      <button
        aria-label="decrement"
        className="px-2 py-1 border rounded disabled:opacity-50"
        onClick={() => setValue(v => clamp(v - step, min, max))}
        disabled={!canDecrement}
      >
        -
      </button>
      <span className="min-w-8 text-center" data-testid="counter-value">{value}</span>
      <button
        aria-label="increment"
        className="px-2 py-1 border rounded disabled:opacity-50"
        onClick={() => setValue(v => clamp(v + step, min, max))}
        disabled={!canIncrement}
      >
        +
      </button>
    </div>
  );
}
