import { useEffect, useState } from "react";

function News() {
  const [news, setNews] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("tesla");
  const [currentPage, setCurrentPage] = useState(1);

  const itemPerPage = 6;

  useEffect(() => {
    fetchNews(query);
  }, []);

  const lastIndex = currentPage * itemPerPage;
  const firstIndex = lastIndex - itemPerPage;
  const currentNews = news.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(news.length / itemPerPage);

  function fetchNews(searchText) {
    setLoading(true);
    setError("");

    fetch(
      `https://newsapi.org/v2/everything?q=tesla&from=2026-03-09&sortBy=publishedAt&apiKey=632bb722efe3405aa5a247244c35a628`
    )
      .then((response) => response.json())
      .then((json) => {
        setNews(json.articles || []);
        setCurrentPage(1);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch data.");
        setLoading(false);
      });
  }

  function handleSearch(e) {
    e.preventDefault();
    fetchNews(query);
  }

  function handlePrev() {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  }

  function handleNext() {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  }

  if (loading) {
    return (
      <h2 className="text-center text-2xl font-semibold mt-10">Loading...</h2>
    );
  }

  if (error) {
    return (
      <h2 className="text-center text-red-600 text-2xl font-semibold mt-10">
        {error}
      </h2>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
          News App
        </h1>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
        >
          <input
            type="text"
            placeholder="Search news..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full sm:w-96 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Search
          </button>
        </form>

        {/* News List */}
        {currentNews.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">No news found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentNews.map((article, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
              >
                <img
                  src={
                    article.urlToImage ||
                    "https://via.placeholder.com/400x200?text=No+Image"
                  }
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />

                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-sm text-gray-500 mb-2">
                    {article.source?.name}
                  </p>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {article.description || "No description available."}
                  </p>

                  <a
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                  >
                    Read More
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg disabled:bg-gray-400"
            >
              Prev
            </button>

            <span className="text-lg font-medium">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg disabled:bg-gray-400"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default News;