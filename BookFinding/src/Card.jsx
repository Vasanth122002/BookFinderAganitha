import React from "react";
import { COVER_API } from "./Env";
//single book
const Card = React.memo(({ book }) => {
  const coverId = book.cover_i;
  const coverSrc = coverId
    ? `${COVER_API}${coverId}-M.jpg`
    : "https://placehold.co/150x225/e5e7eb/7f7f7f?text=No+Cover";
  const authors = book.author_name
    ? book.author_name.join(", ")
    : "Unknown Author";
  const firstPublishYear = book.first_publish_year || "N/A";

  const title = book.title || "Untitled Book";

  return (
    <div className="gridBox">
      <div className="bookImgContainer">
        <img
          className="bookImg"
          src={coverSrc}
          alt={`${title} Cover`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://placehold.co/150x225/e5e7eb/7f7f7f?text=No+Cover";
          }}
        />
      </div>

      <h3 className="bookTitle" title={title}>
        {title}
      </h3>

      <p className="bookAuthor"> Author: {authors}</p>

      <p className="bookYear"> Published: {firstPublishYear}</p>

      <button
        className="details-button"
        onClick={() =>
          window.open(`https://openlibrary.org${book.key}`, "_blank")
        }
        aria-label={`View details for ${title}`}
      >
        View Details
      </button>
    </div>
  );
});
export default Card;
