import { Upload } from "lucide-react";

function UploadCard() {
  return (
    <button
      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700
                 text-white px-6 py-3 rounded-xl shadow-md transition"
    >
      <Upload size={20} />
      Upload Document
    </button>
  );
}

export default UploadCard;