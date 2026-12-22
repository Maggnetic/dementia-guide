"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { firstSteps } from "@/lib/site";

const key = "first-steps-done";
const changed = "first-steps-changed";

let memory = "";

function read() {
  try {
    return localStorage.getItem(key) ?? memory;
  } catch {
    return memory;
  }
}

function write(value: string) {
  memory = value;
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage is blocked: ticks last until the page is closed.
  }
  window.dispatchEvent(new Event(changed));
}

function subscribe(callback: () => void) {
  window.addEventListener(changed, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(changed, callback);
    window.removeEventListener("storage", callback);
  };
}

export function FirstStepsList() {
  const saved = useSyncExternalStore(subscribe, read, () => "");
  const done = new Set(saved.split(",").filter(Boolean));

  function toggle(id: string) {
    if (done.has(id)) done.delete(id);
    else done.add(id);
    write([...done].join(","));
  }

  return (
    <>
      <p className="needs-script mb-6">
        Tick each one when it is done. Your ticks are saved on this device only.
      </p>
      <ol role="list" className="grid gap-6">
        {firstSteps.map((step, index) => (
          <li key={step.id} className="step">
            <div className="step-top">
              <span aria-hidden="true" className="step-number">
                {index + 1}
              </span>
              <h2 className="step-title">{step.title}</h2>
            </div>
            <p className="my-2">{step.text}</p>
            <p>
              <Link href={step.href} className="big-link">
                {step.linkText}
              </Link>
            </p>
            <label className="step-tick">
              <input
                type="checkbox"
                checked={done.has(step.id)}
                onChange={() => toggle(step.id)}
              />
              <span>
                Done<span className="sr-only">: {step.title}</span>
              </span>
            </label>
          </li>
        ))}
      </ol>
    </>
  );
}
