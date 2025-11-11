"use client";
import { useChatStore } from "../stores/useChatStore";

export default function ChatListItem({ chat }) {
  const {
    setActiveChatId,
    togglePin,
    renameChat,
    removeChat,
    activeChatId,
  } = useChatStore();

  // Extract the first 2 words from chat.title
  const firstTwoWords = chat.title.split(" ").slice(0, 2).join(" ");

  return (
    <div
      onClick={() => setActiveChatId(chat.id)}
      className={`flex justify-between items-center p-2 rounded cursor-pointer hover:bg-gray-50 ${
        activeChatId === chat.id ? "bg-gray-100" : ""
      }`}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1">
          <div className="truncate font-medium">{chat.title}</div>
          {chat.pinned && <span className="text-indigo-600">📌</span>}
        </div>
        {/* {chat.lastSnippet && (
          <div className="text-xs text-gray-500 truncate">
            {chat.lastSnippet}
          </div>
        )} */}
      </div>

      {/* Display first 2 words on the right */}
<div className="truncate font-medium">{chat.title}</div>

      <div className="flex gap-1 ml-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            togglePin(chat.id);
          }}
        >
          📌
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            const name = prompt("Rename chat", chat.title);
            if (name) renameChat(chat.id, name);
          }}
        >
          ✏️
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (confirm("Delete this chat?")) removeChat(chat.id);
          }}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
