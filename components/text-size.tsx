"use client";

import { useSyncExternalStore } from "react";

/** public/text-size.js applies the saved size before the page is drawn. */
const sizes = [
  { value: "normal", label: "Normal", className: "text-base" },
  { value: "large", label: "Large", className: "text-lg" },
  { value: "largest", label: "Largest", className: "text-xl" },
];

const changed = "text-size-changed";

function subscribe(callback: () => void) {
  window.addEventListener(changed, callback);
  return () => window.removeEventListener(changed, callback);
}

function choose(value: string) {
  document.documentElement.dataset.textSize = value;
  try {
    localStorage.setItem("text-size", value);
  } catch {
    // Storage is blocked: the size still changes for this page.
  }
  window.dispatchEvent(new Event(changed));
}

export function TextSize() {
  const current = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.textSize ?? "normal",
    () => "normal",
  );

  return (
    <div
      role="group"
      aria-labelledby="text-size-label"
      className="needs-script flex flex-wrap items-center gap-2"
    >
      <span id="text-size-label" className="mr-1 w-full sm:w-auto">
        Text size
      </span>
      {sizes.map((size) => (
        <button
          key={size.value}
          type="button"
          aria-pressed={current === size.value}
          onClick={() => choose(size.value)}
          className={`size-button ${size.className}`}
        >
          {size.label}
        </button>
      ))}
    </div>
  );
}
