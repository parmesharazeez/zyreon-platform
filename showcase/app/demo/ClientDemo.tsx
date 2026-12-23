"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { customer, seed } from "@/lib/platform/demo";

const Workspace = dynamic(() => import("@/components/platform/Workspace"), {
  ssr: false,
  loading: () => (
    <p className="wrap band" role="status">
      Opening the client demo…
    </p>
  ),
});

export default function ClientDemo() {
  const [rows] = useState(seed);
  return <Workspace actor={customer} initial={rows} demo initialClient />;
}
