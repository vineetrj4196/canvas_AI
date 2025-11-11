"use client";
import { useState, useMemo } from "react";
import { useChatStore } from "../stores/useChatStore";
import ChatListItem from "./ChatListItem";
import clsx from "clsx";

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const [search, setSearch] = useState("");
  const { chats, createNewChat } = useChatStore();

  const pinned = useMemo(() => chats.filter((c) => c.pinned), [chats]);
  const others = useMemo(() => chats.filter((c) => !c.pinned), [chats]);

  const filter = (list) =>
    search
      ? list.filter(
          (c) =>
            c.title.toLowerCase().includes(search.toLowerCase()) ||
            (c.lastSnippet || "").toLowerCase().includes(search.toLowerCase())
        )
      : list;

  return (
    <aside
      className={clsx(
        "bg-white border-r transition-all",
        open ? "w-80" : "w-16"
      )}
    >
      <div className="flex items-center justify-between p-3 border-b ">
        <div className="flex items-center gap-2">
          <button onClick={() => setOpen(!open)}>☰</button>
          {open && <h2 className="font-semibold text-lg">Chats</h2>}
        </div>
        {open && (
          <button
            onClick={() => {
              const userInput = prompt("Enter first message"); // or get from input
              if (userInput) createNewChat(userInput);
            }}
            className="bg-indigo-600 text-white rounded px-3 py-1"
          >
            New
          </button>
        )}
      </div>

      {open && (
        <div className="p-3">
          <input
            className="w-full border px-3 py-2 rounded"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      )}

      <div
        className="p-2 overflow-auto"
        style={{ height: "calc(100vh - 130px)" }}
      >
        {filter(pinned).length > 0 && (
          <>
            <div className="px-3 text-xs text-gray-500 uppercase">Pinned</div>
            {filter(pinned).map((chat) => (
              <ChatListItem key={chat.id} chat={chat} compact={!open} />
            ))}
            <hr className="my-2" />
          </>
        )}

        {filter(others).map((chat) => (
          <ChatListItem key={chat.id} chat={chat} compact={!open} />
        ))}
      </div>
    </aside>
  );
}
