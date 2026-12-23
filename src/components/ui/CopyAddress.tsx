"use client";
import { useState } from "react";
import { FOUNDER } from "@/data/zyreon";
export default function CopyAddress() {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");
  return (
    <span role="status">
      {status === "manual" ? (
        <span className="select-all">{FOUNDER.email}</span>
      ) : (
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(FOUNDER.email);
              setStatus("copied");
            } catch {
              setStatus("manual");
            }
          }}
        >
          {status === "copied" ? "Copied" : "Copy email"}
        </button>
      )}
    </span>
  );
}
