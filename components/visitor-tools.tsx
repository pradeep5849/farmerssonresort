"use client";
import { useEffect } from "react";
import { guideTools, inputSchema } from "@/lib/resort-guide";

type Registry = {
  registerTool(tool: {
    name: string;
    description: string;
    inputSchema: typeof inputSchema;
    execute: () => Promise<{content: {type: string; text: string}[]}>;
  }, options?: {signal: AbortSignal}): void;
  unregisterTool?: (name: string) => void;
};

export default function VisitorTools() {
  useEffect(() => {
    const registry = (navigator as Navigator & { modelContext?: Registry }).modelContext;
    if (!registry?.registerTool) return;
    const controller = new AbortController();
    const registered: string[] = [];
    for (const {name, description, text} of guideTools) {
      try {
        registry.registerTool({
          name, description, inputSchema,
          execute: async () => ({content: [{type: "text", text}]}),
        }, {signal: controller.signal});
        registered.push(name);
      } catch {
        // Optional browser API. Unsupported implementations must not interrupt booking.
      }
    }
    return () => {
      controller.abort();
      for (const name of registered) {
        try { registry.unregisterTool?.(name); } catch { /* Already removed by abort. */ }
      }
    };
  }, []);
  return null;
}
