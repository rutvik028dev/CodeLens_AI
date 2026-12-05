
import { useState } from "react";
import { checkBackendHealth } from "./services/healthService";

function App() {
  const [status, setStatus] = useState("Not connected");
  const [loading, setLoading] = useState(false);

  const handleConnectionTest = async () => {
    setLoading(true);

    try {
      const data = await checkBackendHealth();

      setStatus(
        data.status === "healthy"
          ? "Backend connected successfully"
          : "Unexpected response"
      );
    } catch {
      setStatus("Backend connection failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background">
      <h1 className="text-5xl font-bold text-text-primary">
        CodeLens <span className="text-primary">AI</span>
      </h1>

      <p className="mt-4 text-lg text-text-secondary">
        Analyze. Understand. Improve.
      </p>

      <button
        onClick={handleConnectionTest}
        disabled={loading}
        className="mt-8 rounded-lg bg-primary-dark px-6 py-3 font-semibold text-white disabled:opacity-50"
      >
        {loading ? "Connecting..." : "Test Backend Connection"}
      </button>

      <p
        className={`mt-5 font-medium ${
          status === "Backend connected successfully"
            ? "text-primary-dark"
            : status === "Backend connection failed"
            ? "text-red-600"
            : "text-text-secondary"
        }`}
      >
        {status}
      </p>
    </main>
  );
}

export default App;
