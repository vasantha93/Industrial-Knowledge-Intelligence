import { FileText } from "lucide-react";

function RecentDocuments() {
  const documents = [
    {
      name: "Boiler_Manual.pdf",
      type: "PDF",
      uploaded: "Today",
      status: "Available",
    },
    {
      name: "PLC_Guide.pdf",
      type: "PDF",
      uploaded: "Yesterday",
      status: "Available",
    },
    {
      name: "Safety_SOP.pdf",
      type: "PDF",
      uploaded: "2 days ago",
      status: "Available",
    },
    {
      name: "Maintenance_Report.pdf",
      type: "PDF",
      uploaded: "Last week",
      status: "Available",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">
        Recent Documents
      </h2>

      <table className="w-full">
        <thead>
          <tr className="border-b text-left text-gray-500">
            <th className="pb-3">Document</th>
            <th>Type</th>
            <th>Uploaded</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {documents.map((doc, index) => (
            <tr
              key={index}
              className="border-b hover:bg-gray-50"
            >
              <td className="py-4 flex items-center gap-3">
                <FileText className="text-blue-600" />
                {doc.name}
              </td>

              <td>{doc.type}</td>

              <td>{doc.uploaded}</td>

              <td>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                  {doc.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentDocuments;