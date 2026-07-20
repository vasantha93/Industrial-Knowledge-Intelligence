import { useState } from "react";
import axios from "axios";
import {
  Search,
  Bot,
  FileText,
  Wrench,
  ShieldCheck,
  Cpu,
} from "lucide-react";

function AISearch() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (question.trim() === "") {
      alert("Please enter a question.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:5000/search",
        {
          query: question,
        }
      );

      setResponse(res.data.answer);
    } catch (error) {
      console.error(error);
      setResponse("Unable to connect to AI Server.");
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    "Boiler Startup Procedure",
    "PLC Wiring Guide",
    "Safety SOP",
    "Maintenance Checklist",
  ];

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          AI Knowledge Search
        </h1>

        <p className="text-gray-600 mt-2">
          Search industrial manuals and technical documents using AI.
        </p>
      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl shadow-md p-6">

        <div className="flex gap-4">

          <div className="flex flex-1 items-center gap-3 border rounded-xl px-4 py-3">

            <Search className="text-blue-600" />

            <input
              type="text"
              placeholder="Ask anything..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="flex-1 outline-none"
            />

          </div>

          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-xl"
          >
            Ask AI
          </button>

        </div>

      </div>

      {/* Suggestions */}

      <div className="bg-white rounded-2xl shadow-md p-6">

        <h2 className="text-xl font-semibold mb-4">
          Quick Suggestions
        </h2>

        <div className="grid grid-cols-2 gap-4">

          {suggestions.map((item, index) => (

            <button
              key={index}
              onClick={() => setQuestion(item)}
              className="flex items-center gap-3 bg-gray-50 hover:bg-blue-50 rounded-xl p-4 text-left"
            >

              {index === 0 && <Wrench className="text-blue-600" />}
              {index === 1 && <Cpu className="text-green-600" />}
              {index === 2 && <ShieldCheck className="text-orange-600" />}
              {index === 3 && <FileText className="text-purple-600" />}

              {item}

            </button>

          ))}

        </div>

      </div>

      {/* AI Response */}

      <div className="bg-white rounded-2xl shadow-md p-6">

        <div className="flex items-center gap-3 mb-4">

          <Bot className="text-blue-600" />

          <h2 className="text-xl font-bold">
            AI Assistant
          </h2>

        </div>

        <div className="bg-gray-50 rounded-xl p-5 min-h-[200px] whitespace-pre-line">

          {loading ? (

            <p>Thinking...</p>

          ) : response ? (

            <p>{response}</p>

          ) : (

            <div>

              <p className="font-semibold">
                Ask a question about your documents.
              </p>

              <ul className="list-disc ml-5 mt-3">

                <li>How to start boiler?</li>

                <li>PLC Guide</li>

                <li>Safety SOP</li>

                <li>Maintenance</li>

              </ul>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default AISearch;