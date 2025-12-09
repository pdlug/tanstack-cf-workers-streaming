"use client";

import { createServerFn } from "@tanstack/react-start";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

const testStream = createServerFn().handler(async function* () {
  console.log("[server] Starting stream");
  yield { count: 1 };
  console.log("[server] Yielded 1");
  yield { count: 2 };
  console.log("[server] Yielded 2");
  yield { count: 3 };
  console.log("[server] Yielded 3");
});

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const [results, setResults] = useState<Array<{ count: number }>>([]);
  const [status, setStatus] = useState<"idle" | "streaming" | "done" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  async function handleTest() {
    setResults([]);
    setStatus("streaming");
    setError(null);

    try {
      for await (const item of await testStream()) {
        console.log("[client] Received:", item);
        setResults((prev) => [...prev, item]);
      }
      setStatus("done");
    } catch (err) {
      console.error("[client] Error:", err);
      setError(err instanceof Error ? err.message : String(err));
      setStatus("error");
    }
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Streaming Server Function Test</h1>
      <button
        onClick={() => void handleTest()}
        disabled={status === "streaming"}
        className="rounded-lg bg-blue-600 px-6 py-3 text-lg font-semibold text-white shadow-md transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        {status === "streaming" ? "Streaming..." : "Test Stream"}
      </button>

      <div style={{ marginTop: "1rem" }}>
        <strong>Status:</strong> {status}
      </div>

      {error && (
        <div style={{ marginTop: "1rem", color: "red" }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {results.length > 0 && (
        <div style={{ marginTop: "1rem" }}>
          <strong>Results:</strong>
          <ul>
            {results.map((r, i) => (
              <li key={i}>count: {r.count}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
