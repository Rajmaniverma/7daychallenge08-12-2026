import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

const Responsebox = ({ messages = [], isLoading = false }) => {
  const messageEndRef = useRef(null);
  const [darkMode, setDarkMode] = useState(false);

  // Auto scroll to latest message
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  // Format timestamp
  const formatTime = (timestamp) => {
    if (!timestamp) return "";

    return new Date(timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div
      className={`w-full h-full flex flex-col transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-300 dark:border-gray-700">

        <div>
          <h2 className="font-semibold text-lg">MeTo AI</h2>
          <p className="text-xs text-gray-500">
            Your intelligent AI assistant
          </p>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4">

        {/* Empty State */}
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">

            <div className="text-5xl mb-4">🤖</div>

            <h2 className="text-xl font-semibold">
              Welcome to MeTo AI!
            </h2>

            <p className="text-gray-500 mt-2">
              Ask me anything. I'm here to help you.
            </p>

          </div>
        )}

        {/* Message Mapping */}
        <div className="flex flex-col gap-5 max-w-4xl mx-auto">

          {messages.map((msg, index) => {
            const isUser = msg.role === "user";
            const isError = msg.role === "error";

            return (
              <div
                key={index}
                className={`flex w-full ${
                  isUser ? "justify-start" : "justify-end"
                }`}
              >

                <div
                  className={`flex items-start gap-3 max-w-[90%] md:max-w-[75%] ${
                    isUser ? "flex-row" : "flex-row-reverse"
                  }`}
                >

                  {/* Avatar */}
                  <div
                    className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-lg ${
                      isUser
                        ? "bg-gray-300"
                        : "bg-blue-600"
                    }`}
                  >
                    {isUser ? "👤" : isError ? "⚠️" : "🤖"}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`px-4 py-3 rounded-2xl shadow-sm overflow-hidden ${
                      isUser
                        ? "bg-white text-gray-800 rounded-bl-none"
                        : isError
                        ? "bg-red-100 text-red-700 rounded-br-none"
                        : darkMode
                        ? "bg-gray-700 text-white rounded-br-none"
                        : "bg-blue-600 text-white rounded-br-none"
                    }`}
                  >

                    {/* Markdown Content */}
                    <div className="text-sm sm:text-base break-words prose max-w-none prose-pre:overflow-x-auto prose-pre:rounded-lg prose-pre:bg-gray-900 prose-pre:text-white prose-code:before:content-none prose-code:after:content-none prose-p:my-1 prose-headings:my-2 prose-ul:my-2 prose-ol:my-2">
                      <ReactMarkdown>
                        {msg.content}
                      </ReactMarkdown>
                    </div>

                    {/* Timestamp */}
                    {msg.timestamp && (
                      <p className="text-[10px] mt-2 opacity-60 text-right">
                        {formatTime(msg.timestamp)}
                      </p>
                    )}

                  </div>

                </div>

              </div>
            );
          })}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex justify-end">

              <div className="flex items-center gap-3">

                <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center">
                  🤖
                </div>

                <div
                  className={`px-5 py-4 rounded-2xl rounded-br-none ${
                    darkMode
                      ? "bg-gray-700"
                      : "bg-blue-100"
                  }`}
                >

                  <div className="flex gap-1">

                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></span>

                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:150ms]"></span>

                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:300ms]"></span>

                  </div>

                </div>

              </div>

            </div>
          )}

          {/* Auto Scroll Reference */}
          <div ref={messageEndRef} />

        </div>

      </div>
    </div>
  );
};

export default Responsebox;