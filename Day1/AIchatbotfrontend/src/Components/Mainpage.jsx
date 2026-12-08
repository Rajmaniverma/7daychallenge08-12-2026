import { useState } from "react";
import InputBox from "./InputBox";
import Responsebox from "./Responsebox";

const Mainpage = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

const handleSend = async (questionText) => {
    setIsLoading(true);

    try {
        const response = await fetch("https://sevendaychallenge08-12-2026.onrender.com/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                message: questionText,
                history: messages
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Server error");
        }

        setMessages((prev) => [
            ...prev,
            { role: "user", content: questionText },
            { role: "assistant", content: data.answer }
        ]);

    } catch (error) {
        console.log(error);
    } finally {
        setIsLoading(false);
    }
};

  return (
    <div className="text-black w-full min-h-screen flex items-center justify-center p-4 bg-gray-100">

      <div className="w-full max-w-6xl h-[80vh] bg-slate-200 mx-auto flex flex-col rounded-xl overflow-hidden shadow-lg">
        
        <div className="flex-1 w-full overflow-y-auto p-4">
          <Responsebox messages={messages} isLoading={isLoading} />
        </div>

        <div className="bg-white border-t border-gray-200 w-full p-4 shrink-0">
          <InputBox onSend={handleSend} disabled={isLoading} />
        </div>

      </div>
    </div>
  );
};

export default Mainpage;
