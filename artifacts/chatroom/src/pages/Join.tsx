import { useState } from "react";

const OWNER_NAME = "jacoob";
const JACOOB_PASSWORD = "JACOOBisNOTstinky";

interface JoinPageProps {
  onJoin: (username: string) => void;
}

export default function JoinPage({ onJoin }: JoinPageProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState<"name" | "password">("name");
  const [password, setPassword] = useState("");
  const [pwError, setPwError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) { setError("Please enter a name."); return; }
    if (trimmed.length > 32) { setError("Name must be 32 characters or fewer."); return; }
    if (!/^[a-zA-Z0-9_\-]+$/.test(trimmed)) { setError("Only letters, numbers, _ and - are allowed."); return; }
    if (trimmed === OWNER_NAME) {
      setStep("password");
      return;
    }
    onJoin(trimmed);
  }

  function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password === JACOOB_PASSWORD) {
      onJoin(name.trim());
    } else {
      setPwError("Incorrect password.");
      setPassword("");
    }
  }

  if (step === "password") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 border border-primary/30 mb-4">
              <span className="text-primary text-2xl font-mono font-bold">#</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">
              Verify Identity
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Enter the password to join as{" "}
              <span className="font-mono text-primary">jacoob</span>
            </p>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                autoFocus
                onChange={(e) => { setPassword(e.target.value); setPwError(""); }}
                placeholder="••••••••"
                className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary/60 transition-all font-mono text-sm"
              />
              {pwError && <p className="text-destructive text-xs mt-2">{pwError}</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground font-semibold rounded-lg px-4 py-3 text-sm hover:opacity-90 active:opacity-80 transition-all focus:outline-none focus:ring-2 focus:ring-primary/60"
            >
              Verify & Enter
            </button>
            <button
              type="button"
              onClick={() => { setStep("name"); setPassword(""); setPwError(""); }}
              className="w-full text-muted-foreground text-sm hover:text-foreground transition-colors py-1"
            >
              ← Use a different name
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 border border-primary/30 mb-4">
            <span className="text-primary text-2xl font-mono font-bold">#</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            Join the Chat
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Choose a name to get started
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">
              Username
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(""); }}
              placeholder="Username"
              autoFocus
              maxLength={32}
              className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary/60 transition-all font-mono text-sm"
            />
            {error && <p className="text-destructive text-xs mt-2">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground font-semibold rounded-lg px-4 py-3 text-sm hover:opacity-90 active:opacity-80 transition-all focus:outline-none focus:ring-2 focus:ring-primary/60"
          >
            Enter Chat
          </button>
        </form>

        <p className="text-muted-foreground text-xs text-center mt-6">
          Letters, numbers, _ and - only
        </p>
      </div>
    </div>
  );
}
