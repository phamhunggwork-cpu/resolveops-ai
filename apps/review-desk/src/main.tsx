import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [health, setHealth] = useState("Not checked");
  async function checkGateway() {
    setHealth("Checking…");
    try {
      const res = await fetch("/api/health");
      if (!res.ok) throw new Error("unavailable");
      const data: unknown = await res.json();
      setHealth(JSON.stringify(data));
    } catch {
      setHealth(
        "Gateway unavailable. Start npm run dev:gateway in another terminal.",
      );
    }
  }
  return (
    <main>
      <p>LOCAL DEVELOPMENT · INITIALIZATION ONLY</p>
      <h1>ResolveOps AI</h1>
      <h2>Support replies grounded in order data and approved policies.</h2>
      <p>
        This shell confirms the frontend and gateway can communicate. Ticket
        intake, authentication, review, AI tools and sending are not implemented
        yet.
      </p>
      <button type="button" onClick={checkGateway}>
        Check local gateway
      </button>
      <pre aria-live="polite">{health}</pre>
    </main>
  );
}
const root = document.getElementById("root");
if (!root) throw new Error("Missing application root");
createRoot(root).render(<App />);
