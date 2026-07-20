import { useState, useEffect } from "react";
import axios from "axios";
import { Search, Upload } from "lucide-react";

import DocumentCard from "../components/DocumentCard";
import Modal from "../components/Modal";

function Documents() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [fileType, setFileType] = useState("All");

  const [documents, setDocuments] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:5000/documents"
      );

      setDocuments(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const uploadFile = async () => {
    if (!selectedFile) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      setUploading(true);

      const response = await axios.post(
        "http://127.0.0.1:5000/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert(response.data.message);

      setSelectedFile(null);
      setIsModalOpen(false);

      fetchDocuments();
    } catch (error) {
      console.error(error);
      alert("Upload Failed");
    } finally {
      setUploading(false);
    }
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType =
      fileType === "All" || doc.type === fileType;

    return matchesSearch && matchesType;
  });

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Documents
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all your industrial documents
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md transition"
        >
          <Upload size={20} />
          Upload Document
        </button>
      </div>

      {/* Search & Filter */}

      <div className="flex gap-4 mt-8">
        <div className="relative flex-1">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white rounded-xl border border-gray-300 pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none"
          />
        </div>

        <select
          value={fileType}
          onChange={(e) => setFileType(e.target.value)}
          className="border rounded-xl px-5"
        >
          <option value="All">All Files</option>
          <option value="PDF">PDF</option>
          <option value="DOCX">DOCX</option>
        </select>
      </div>

      {/* Documents */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {filteredDocuments.length > 0 ? (
          filteredDocuments.map((doc) => (
            <DocumentCard
              key={doc.id}
              name={doc.name}
              size={doc.size}
              uploaded={doc.uploaded}
            />
          ))
        ) : (
          <p>No documents found</p>
        )}
      </div>

      {/* Upload Modal */}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <h2 className="text-2xl font-bold mb-6">
          Upload Document
        </h2>

        <div className="space-y-4">

          <input
            type="file"
            onChange={(e) => setSelectedFile(e.target.files[0])}
            className="w-full border rounded-lg p-3"
          />

          <button
            onClick={uploadFile}
            disabled={uploading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
          >
            {uploading ? "Uploading..." : "Upload"}
          </button>

        </div>
      </Modal>
    </>
  );
}

export default Documents;