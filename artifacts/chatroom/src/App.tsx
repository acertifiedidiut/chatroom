import { useState } from "react";
import ChatPage from "./pages/Chat";
import JoinPage from "./pages/Join";

const USERNAME_KEY = "chatroom-username";

export default function App() {
  const [username, setUsername] = useState<string | null>(() => {
    return localStorage.getItem(USERNAME_KEY) ?? null;
  });

  function handleJoin(name: string) {
    localStorage.setItem(USERNAME_KEY, name);
    setUsername(name);
  }

  function handleLeave() {
    localStorage.removeItem(USERNAME_KEY);
    setUsername(null);
  }

  function handleJoinFailed() {
    localStorage.removeItem(USERNAME_KEY);
    setUsername(null);
  }

  if (!username) {
    return <JoinPage onJoin={handleJoin} />;
  }

  return (
    <ChatPage
      username={username}
      onLeave={handleLeave}
      onJoinFailed={handleJoinFailed}
    />
  );
}
