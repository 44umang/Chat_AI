import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BookmarkPlus } from "lucide-react";

export const ChatMessage = ({ message, onSaveNote }) => {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex gap-3 mb-4 animate-in slide-in-from-bottom-2 duration-300",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "group relative max-w-[80%] rounded-2xl px-4 py-3 shadow-sm transition-all hover:shadow-md",
          isUser
            ? "bg-blue-600 text-white" 
            : "bg-gray-100 text-gray-800 border border-gray-300" 
        )}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap ">
          {message.content}
        </p>

        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "absolute -top-2 -right-2 h-7 w-7 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md",
            isUser
              ? "bg-gray-100 text-blue-600 hover:bg-gray-200"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          )}
          onClick={() => onSaveNote(message)}
          title="Save as note"
        >
          <BookmarkPlus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
