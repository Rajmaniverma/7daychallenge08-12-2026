import { useState } from "react";

const InputBox = ({ onSend, disabled = false }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || disabled) return;

    // Pass the message up to Mainpage (if connected)
    if (onSend) {
      onSend(trimmed);
    }
    setText(""); // Clear input after sending
  };

  // Send on Enter, allow new line on Shift + Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl mx-auto bg-white rounded-2xl p-2 shadow-md border border-gray-200 flex items-end gap-2 focus-within:ring-2 focus-within:ring-blue-500 transition"
    >
      <textarea
        rows={1}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask MeTo anything..."
        disabled={disabled}
        className="flex-1 bg-transparent text-gray-800 placeholder-gray-400 resize-none border-none outline-none px-3 py-2 max-h-32 overflow-y-auto text-sm sm:text-base"
      />

      <button
        type="submit"
        disabled={!text.trim() || disabled}
        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium px-4 py-2 rounded-xl transition shrink-0"
      >
        Send
      </button>
    </form>
  );
};

export default InputBox;
