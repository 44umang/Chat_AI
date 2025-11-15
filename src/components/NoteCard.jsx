import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Bot, Trash2, User } from "lucide-react";

export const NoteCard = ({ note, onDelete }) => {
  const isUser = note.source === "user";

  return (
    <Card className="group relative overflow-hidden transition-all hover:shadow-lg animate-in fade-in-50 slide-in-from-bottom-2 duration-300">
      <div className="p-4">
    
        <div className="flex items-start justify-between gap-3 mb-3">
          <div
            className={cn(
              "flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium",
              isUser
                ? "bg-blue-100 text-blue-800" // fully visible user tag
                : "bg-gray-100 text-gray-800"  // fully visible AI tag
            )}
          >
            {isUser ? <User className="h-3 w-3" /> : <Bot className="h-3 w-3" />}
            {isUser ? "You" : "AI"}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:text-red-800 hover:bg-red-100"
            onClick={() => onDelete(note.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

    
        <p className="text-sm leading-relaxed text-gray-900 whitespace-pre-wrap break-words">
          {note.content}
        </p>

      
        <p className="text-xs text-gray-500 mt-3">
          {new Date(note.timestamp).toLocaleString()}
        </p>
      </div>
    </Card>
  );
};
