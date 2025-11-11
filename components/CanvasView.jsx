"use client";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { useChatStore } from "../stores/useChatStore";

export default function CanvasView() {
  const { activeChat } = useChatStore();

  if (!activeChat) {
    const messages = [
      "Hey! Ready to create something new?",
      "Hello 👋 What can I help you with today?",
      "Let's start building something cool!",
    ];
    const msg = messages[Math.floor(Math.random() * messages.length)];

    return (
      <div className="max-w-3xl mx-auto p-8">
        <div className="bg-white border rounded-lg p-8 shadow-sm">
          <h1 className="text-2xl font-semibold mb-2">{msg}</h1>
          <p className="text-gray-600">
            Start a new chat or type a message below to begin.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-8">
      <div className="bg-white border rounded-lg p-8 shadow-sm prose">
        {activeChat.messages.map((m, idx) => (
          <div key={idx} className="mb-6">
            {m.role === "user" ? (
              <div className="text-indigo-700 font-medium">
                • Prompt: {m.content}
              </div>
            ) : (
              <ReactMarkdown rehypePlugins={[rehypeRaw]}>
                {m.content}
              </ReactMarkdown>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
