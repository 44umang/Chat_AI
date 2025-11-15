import { NavLink } from "@/components/NavLink";
import { BookMarked, MessageSquare } from "lucide-react";

export const Navigation = () => {
  return (
    <nav className="border-b border-gray-300 bg-white/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
  
          <h1 className="text-xl font-semibold text-gray-900 tracking-wide">
            AI Notes Chat
          </h1>

        
          <div className="flex gap-2">
            <NavLink
              to="/"
              className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all text-gray-700 hover:text-gray-900 hover:bg-gray-100"
              activeClassName="bg-blue-600 text-white shadow-sm"
            >
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Chat</span>
            </NavLink>

            <NavLink
              to="/notes"
              className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all text-gray-700 hover:text-gray-900 hover:bg-gray-100"
              activeClassName="bg-blue-600 text-white shadow-sm"
            >
              <BookMarked className="h-4 w-4" />
              <span className="hidden sm:inline">Notes</span>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};
