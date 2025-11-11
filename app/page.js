"use client";

import CanvasView from "../components/CanvasView";
import InputBar from "../components/InputBar";

export default function Page() {
  return (
    <div className="flex flex-col h-screen">
      <div className="flex-1 overflow-auto">
        <CanvasView />
      </div>
      <InputBar />
    </div>
  );
}
