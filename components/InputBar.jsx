"use client";
import { useState } from "react";
import { useChatStore } from "../stores/useChatStore";
import { mockAiResponse } from "../lib/mockAi";

export default function InputBar() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const { activeChatId, addMessageToActiveChat, createNewChat } = useChatStore();

  const sendMessage = async () => {
    if (!text.trim()) return;
    if (!activeChatId) createNewChat();

    addMessageToActiveChat({ role: "user", content: text });
    setLoading(true);
    const aiText = await mockAiResponse(text);
    addMessageToActiveChat({ role: "assistant", content: aiText });
    setText("");
    setLoading(false);
  };

  return (
    <div className="bg-white border-t p-4 sticky bottom-0">
      <div className="max-w-3xl mx-auto flex items-center gap-3">
        <button className="p-2 rounded hover:bg-gray-100" title="Upload file">
          📎
        </button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          className="flex-1 border px-4 py-3 rounded"
          placeholder="Type your message..."
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-indigo-600 text-white rounded px-4 py-2"
        >
          {loading ? "Thinking..." : "Send"}
        </button>
      </div>
    </div>
  );
}
