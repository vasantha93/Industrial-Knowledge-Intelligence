import { Search, Clock } from "lucide-react";

function RecentSearches() {
  const searches = [
    {
      question: "How to start a boiler?",
      time: "2 min ago",
    },
    {
      question: "PLC wiring guide",
      time: "5 min ago",
    },
    {
      question: "Safety SOP",
      time: "15 min ago",
    },
    {
      question: "Maintenance checklist",
      time: "1 hour ago",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">
        Recent AI Searches
      </h2>

      <div className="space-y-4">
        {searches.map((item, index) => (
          <div
            key={index}
            className="flex items-start justify-between border-b pb-4 last:border-b-0"
          >
            <div className="flex gap-3">
              <div className="bg-blue-100 p-2 rounded-full">
                <Search size={18} className="text-blue-600" />
              </div>

              <div>
                <p className="font-medium text-gray-800">
                  {item.question}
                </p>

                <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                  <Clock size={14} />
                  {item.time}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentSearches;