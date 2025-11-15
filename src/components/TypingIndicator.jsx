export const TypingIndicator = () => {
  return (
    <div className="flex gap-3 mb-4 animate-in slide-in-from-bottom-2 duration-300">
      <div className="max-w-[80%] rounded-2xl px-4 py-3 bg-gray-200 border border-gray-300 shadow-sm">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-gray-800 animate-bounce [animation-delay:-0.3s]" />
          <div className="w-2 h-2 rounded-full bg-gray-800 animate-bounce [animation-delay:-0.15s]" />
          <div className="w-2 h-2 rounded-full bg-gray-800 animate-bounce" />
        </div>
      </div>
    </div>
  );
};
