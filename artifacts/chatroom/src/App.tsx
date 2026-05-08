import { useState } from "react";
import ChatPage from "./pages/Chat";
import JoinPage from "./pages/Join";

export default function App() {
  const [username, setUsername] = useState<string | null>(null);

  if (!username) {
    return <JoinPage onJoin={setUsername} />;
  }

  return <ChatPage username={username} onLeave={() => setUsername(null)} />;
}
