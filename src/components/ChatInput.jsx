import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { useState } from "react";

export const ChatInput = ({ onSend, disabled }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSend(message.trim());
      setMessage("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <Textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your message..."
        disabled={disabled}
        className="min-h-[60px] pr-12 resize-none rounded-2xl border border-gray-300 focus:border-primary focus:ring focus:ring-primary/20 text-gray-800"
      />
      <Button
        type="submit"
        size="icon"
        disabled={!message.trim() || disabled}
        className="absolute right-2 bottom-2 h-9 w-9 rounded-xl bg-gray-800 hover:bg-gray-700 text-white transition-colors"
      >
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
};
