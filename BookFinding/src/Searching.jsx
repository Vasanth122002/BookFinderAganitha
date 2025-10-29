import { Search, Loader } from "lucide-react";
import { constructAPIurl } from "./ApiUrl";
import { useCallback, useEffect, useState } from "react";
import Pagination from "./Pagination";
const InitialQuery = "programming";
// books fetching and filtering logic
function Searching() {
  const [SearchQuery, SetSearchQuery] = useState(InitialQuery);
  const [SearchType, SetSearchType] = useState("q");
  const [results, SetResults] = useState([]);
  const [loading, SetLoading] = useState(false);
  const [error, SetError] = useState(null);
  // fetching from open library search API
  const search = useCallback(async () => {
    SetLoading(true);
    const url = constructAPIurl(SearchQuery, SearchType);
    if (!url) {
      SetLoading(false);
      return;
    }

    let response = await fetch(url);
    console.log(response);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    let data = await response.json();
    console.log(data);
    const filteredResults = data.docs.filter(
      (doc) => doc.title && doc.author_name && doc.first_publish_year
    );
    console.log(filteredResults);
    SetResults(filteredResults);
    SetLoading(false);
    if (filteredResults.length === 0) {
      SetError("No books found matching your criteria.");
    }
  }, [SearchQuery, SearchType]);

  // Initialization of fetching for Books
  useEffect(() => {
    search();
  }, []);

  // fetching whenever search inputs changes
  useEffect(() => {
    if (!SearchQuery.trim()) {
      SetResults([]);
      SetError(null);
      return;
    }

    // debouncing
    const handler = setTimeout(() => {
      search();
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [SearchQuery, SearchType, search]);
  // call search whenever form or submit button executed
  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (SearchQuery.trim()) {
        search();

        console.log(
          `searchquery: ${SearchQuery} searchtype: ${SearchType} results: ${results.author_key} `
        );
      } else {
        SetResults([]);
        SetError("Please enter a search value");
      }
    },
    [SearchQuery, search]
  );

  return (
    <>
      <form onSubmit={handleSubmit} className="search-form">
        <div className="form-layout">
          <div className="input-group">
            <label
              htmlFor="search-query"
              style={{
                position: "absolute",
                width: "1px",
                height: "1px",
                padding: 0,
                margin: "-1px",
                overflow: "hidden",
                clip: "rect(0, 0, 0, 0)",
                whiteSpace: "nowrap",
                border: 0,
              }}
            >
              Search Query
            </label>
            <div>
              <input
                id="search-query"
                className="search-input"
                type="text"
                value={SearchQuery}
                onChange={(e) => SetSearchQuery(e.target.value)}
                placeholder="e.g., To Kill a Mockingbird, Jane Austen, quantum physics"
                autoComplete="off"
              />
            </div>
          </div>

          <div className="button-area">
            <div className="select-wrapper">
              <label
                htmlFor="search-type"
                style={{
                  position: "absolute",
                  width: "1px",
                  height: "1px",
                  padding: 0,
                  margin: "-1px",
                  overflow: "hidden",
                  clip: "rect(0, 0, 0, 0)",
                  whiteSpace: "nowrap",
                  border: 0,
                }}
              >
                Search By
              </label>
              <select
                className="search-select"
                id="search-type"
                value={SearchType}
                onChange={(e) => SetSearchType(e.target.value)}
              >
                <option value="q">General Search</option>
                <option value="title">Title Only</option>
                <option value="author">Author Only</option>
              </select>
            </div>

            <button
              type="submit"
              className="search-button"
              disabled={loading || !SearchQuery.trim()}
            >
              {loading ? (
                <Loader className="button-icon" />
              ) : (
                <>
                  <Search className="button-icon" />
                  Search
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      <Pagination results={results} loading={loading} error={error} />
    </>
  );
}

export default Searching;
