import { useState } from "react";
import { Search } from "lucide-react";
import { questions } from "./db";

export function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);
  const [filteredQuestions, setFilteredQuestions] = useState(questions);

  const handleSearch = () => {
    if (searchQuery.trim() === "") {
      setFilteredQuestions(questions);
    } else {
      const query = searchQuery.trim().toLowerCase();
      const filtered = questions.filter((q) =>
        q.question.toLowerCase().startsWith(query)
      );
      setFilteredQuestions(filtered);
    }
  };

  const handleKeyDown = (e: { key: string }) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  if (selectedQuestion !== null) {
    return (
      <div className="min-h-screen bg-linear-to-br from-rose-50 to-red-50">
        <nav className="bg-white shadow-sm border-b border-red-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <button
                onClick={() => setSelectedQuestion(null)}
                className="text-2xl sm:text-3xl font-bold bg-linear-to-r from-red-600 to-rose-500 bg-clip-text text-transparent hover:from-red-700 hover:to-rose-600 transition-all"
              >
                philosophiy-ex
              </button>
            </div>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <button
            onClick={() => setSelectedQuestion(null)}
            className="mb-6 text-red-600 hover:text-red-700 flex items-center gap-2 text-sm sm:text-base"
          >
            ← Orqaga
          </button>

          <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 border border-red-100">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">
              Savol #{selectedQuestion + 1}
            </h2>
            <p className="text-base sm:text-lg text-gray-700 mb-6 sm:mb-8 leading-relaxed">
              {filteredQuestions[selectedQuestion].question}
            </p>

            <div className="bg-red-50 rounded-lg p-4 sm:p-6 border-l-4 border-red-500">
              <h3 className="text-base sm:text-lg font-semibold text-red-800 mb-3">
                Javob:
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {filteredQuestions[selectedQuestion].answer}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-rose-50 to-red-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-2xl sm:text-3xl font-bold bg-linear-to-r from-red-600 to-rose-500 bg-clip-text text-transparent">
              philosophiy-ex
            </div>

            <div className="flex w-full sm:w-auto gap-2 sm:gap-3">
              <input
                type="text"
                placeholder="Qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 sm:w-64 md:w-80 px-4 py-2 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent text-sm sm:text-base"
              />
              <button
                onClick={handleSearch}
                className="bg-red-600 hover:bg-red-700 text-white px-4 sm:px-5 py-2 rounded-lg flex items-center gap-2 transition-colors text-sm sm:text-base whitespace-nowrap"
              >
                <Search size={18} />
                <span className="hidden xs:inline">Qidirish</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 sm:mb-8 lg:mb-10">
          Savollar:
        </h1>

        {filteredQuestions.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center border border-red-100">
            <p className="text-gray-600 text-lg">Hech qanday savol topilmadi</p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {filteredQuestions.map((item, index) => (
              <div
                key={index}
                onClick={() => setSelectedQuestion(index)}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all cursor-pointer border border-red-100 hover:border-red-300 p-4 sm:p-5 lg:p-6 group"
              >
                <div className="flex gap-3 sm:gap-4 items-start">
                  <div className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-linear-to-br from-red-500 to-rose-400 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base group-hover:scale-110 transition-transform">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm sm:text-base lg:text-lg text-gray-800 group-hover:text-red-700 transition-colors leading-relaxed wrap-break-word">
                      {item.question}
                    </p>
                  </div>
                  <div className="shrink-0 text-red-400 group-hover:text-red-600 transition-colors">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
