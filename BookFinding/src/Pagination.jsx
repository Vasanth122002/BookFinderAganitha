import { useState } from "react";
import { Loader, ChevronLeft, ChevronRight } from "lucide-react";
import Card from "./Card";
// displaying items depends on the page
function Pagination({ results, loading, error }) {
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 10;
  const totalBooks = results.length;
  const totalPages = Math.ceil(totalBooks / booksPerPage);

  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = results.slice(indexOfFirstBook, indexOfLastBook);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);

      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);

      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // displays pagenumbers
  const renderPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage + 1 < maxPagesToShow) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => goToPage(i)}
          className={
            i === currentPage
              ? "page-number-button current"
              : "page-number-button"
          }
        >
          {i}
        </button>
      );
    }

    if (startPage > 1) {
      pages.unshift(
        <span key="startEllipsis" className="ellipsis">
          ...
        </span>
      );
    }
    if (endPage < totalPages) {
      pages.push(
        <span key="endEllipsis" className="ellipsis">
          ...
        </span>
      );
    }

    return pages;
  };

  const Bookresults = () => {
    if (loading) {
      return (
        <div className="content-message loading-message">
          <Loader className="loader-icon" />
          <p className="loading-text">Searching the digital library...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="content-message error-message">
          <p className="error-title">Error!</p>
          <p className="error-text">{error}</p>
        </div>
      );
    }
    if (results.length === 0) {
      return (
        <>
          <h1>result length is zero</h1>
        </>
      );
    }
    return (
      <>
        <div className="gridWrapper">
          {currentBooks.map((book) => (
            <Card key={book.key} book={book} />
          ))}
        </div>
      </>
    );
  };

  return (
    <>
      <p className="results">
        Showing {indexOfFirstBook + 1} - {Math.min(indexOfLastBook, totalBooks)}{" "}
        of {totalBooks} books
      </p>
      <section>{Bookresults()}</section>

      {totalPages > 1 && (
        <div className="pagination-controls">
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className={
              currentPage === 1
                ? "pagination-button"
                : "pagination-button active-page"
            }
            aria-label="Previous Page"
          >
            <ChevronLeft />
          </button>

          <div className="page-number-container">{renderPageNumbers()}</div>

          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className={
              currentPage === totalPages
                ? "pagination-button"
                : "pagination-button active-page"
            }
            aria-label="Next Page"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
export default Pagination;
