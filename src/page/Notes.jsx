import { NoteCard } from "@/components/NoteCard";
import { deleteNote } from "@/store/notesSlice";
import { BookMarked } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export default function Notes() {
  const dispatch = useDispatch();
  const { notes } = useSelector((state) => state.notes);

  const handleDeleteNote = (id) => {
    dispatch(deleteNote(id));
    toast.success("Note deleted");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Saved Notes</h1>
          <p className="text-muted-foreground">
            Your collection of saved messages from conversations
          </p>
        </div>

        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center mb-4">
              <BookMarked className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No notes yet</h2>
            <p className="text-muted-foreground max-w-md">
              Start a conversation and save important messages to see them here
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={handleDeleteNote}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
