import { SendHorizontal } from "lucide-react";

function AIChat() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold mb-5">
        Ask Industrial AI
      </h2>

      <textarea
        placeholder="Ask anything about industrial manuals..."
        className="w-full h-40 border rounded-lg p-4 resize-none outline-none focus:ring-2 focus:ring-blue-600"
      ></textarea>

      <button className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition">
        <SendHorizontal size={18} />
        Ask AI
      </button>
    </div>
  );
}

export default AIChat;