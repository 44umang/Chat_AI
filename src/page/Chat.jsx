import { ChatInput } from "@/components/ChatInput";
import { ChatMessage } from "@/components/ChatMessage";
import { TypingIndicator } from "@/components/TypingIndicator";
import { addMessage, setIsTyping } from "@/store/chatSlice";
import { addNote } from "@/store/notesSlice";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export default function Chat() {
  const dispatch = useDispatch();
  const { messages, isTyping } = useSelector((state) => state.chat);
  const messagesEndRef = useRef(null);
  const [apiToken, setApiToken] = useState("");

  useEffect(() => {
    const savedToken = localStorage.getItem("gemini_api_token");
    if (savedToken) {
      setApiToken(savedToken);
    }
  }, []);

  
  const saveToken = (token) => {
    localStorage.setItem("gemini_api_token", token);
    setApiToken(token);
    toast.success("API token saved!");
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSaveNote = (message) => {
    const note = {
      id: `note-${Date.now()}-${Math.random()}`,
      content: message.content,
      timestamp: message.timestamp,
      source: message.role === "user" ? "user" : "assistant",
    };
    dispatch(addNote(note));
    toast.success("Note saved successfully!");
  };

 
  const streamChat = async (userMessage) => {
    const CHAT_URL = "http://localhost:5000/api/chat";

    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      content: userMessage,
      timestamp: Date.now(),
    };

    dispatch(addMessage(userMsg));
    dispatch(setIsTyping(true));

    try {
   
      const headers = {
        "Content-Type": "application/json",
      };

      if (apiToken) {
        headers["Authorization"] = `Bearer ${apiToken}`;
      }

      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: headers,
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        let errorMessage = "Failed to get AI response";
        try {
          const errorData = await response.json();
          errorMessage =
            typeof errorData.error === "string"
              ? errorData.error
              : JSON.stringify(errorData.error);
        } catch (e) {
          errorMessage = `Server error: ${response.status}`;
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      const aiMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.message || "No response",
        timestamp: Date.now(),
      };
      dispatch(addMessage(aiMessage));
      dispatch(setIsTyping(false));
    } catch (error) {
      console.error("Chat error:", error);
      dispatch(setIsTyping(false));

      const errorMsg =
        error instanceof Error ? error.message : "Failed to send message";

      toast.error(errorMsg);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
    
      {!apiToken && (
        <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-3">
          <div className="max-w-4xl mx-auto flex items-center gap-3">
            <input
              type="text"
              placeholder="Enter Gemini API Key (optional)"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target.value.trim()) {
                  saveToken(e.target.value.trim());
                  e.target.value = "";
                }
              }}
            />
            <button
              onClick={(e) => {
                const input = e.target.previousElementSibling;
                if (input.value.trim()) {
                  saveToken(input.value.trim());
                  input.value = "";
                }
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <h2 className="text-2xl font-bold mb-2">Start a conversation</h2>
              <p className="text-muted-foreground max-w-md">
                Ask me anything! I'm here to help. You can save important
                messages as notes for later.
              </p>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  onSaveNote={handleSaveNote}
                />
              ))}
              {isTyping && <TypingIndicator />}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t border-border bg-card/50 backdrop-blur-sm p-4">
        <div className="max-w-4xl mx-auto">
          <ChatInput onSend={streamChat} disabled={isTyping} />
        </div>
      </div>
    </div>
  );
}