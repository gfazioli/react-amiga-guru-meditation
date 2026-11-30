/** The errors the demos throw: the Live demo's buttons and the hero's Create Exception. */
export const TRIGGERS = [
  { id: "type", label: "TypeError", message: "Cannot read property 'foo' of undefined" },
  { id: "range", label: "RangeError", message: "Maximum call stack size exceeded" },
  { id: "ref", label: "ReferenceError", message: "process is not defined" },
  { id: "custom", label: "Custom", message: "💥 Something exploded right where you didn't expect it." },
] as const;

export type TriggerId = (typeof TRIGGERS)[number]["id"];
