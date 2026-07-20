import { FileText, Eye, Trash2 } from "lucide-react";

function DocumentCard({ name, size, uploaded }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6 border border-gray-200">

      {/* File Info */}
      <div className="flex items-center gap-4">
        <div className="bg-blue-100 p-4 rounded-xl">
          <FileText className="text-blue-600" size={30} />
        </div>

        <div className="flex-1">
          <h2 className="font-bold text-lg text-gray-800">
            {name}
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            PDF • {size}
          </p>

          <p className="text-gray-400 text-xs mt-1">
            Uploaded {uploaded}
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-6">
        <button className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition">
          <Eye size={18} />
          View
        </button>

        <button className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition">
          <Trash2 size={18} />
          Delete
        </button>
      </div>
    </div>
  );
}

export default DocumentCard;