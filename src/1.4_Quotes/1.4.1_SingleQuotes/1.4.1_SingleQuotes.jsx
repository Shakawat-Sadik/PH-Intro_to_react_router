import React from "react";
import { Link, useNavigate } from "react-router";

const Quote = ({ xQuote }) => {
  const { id, quote, author } = xQuote;
  return (
    <div className="flex flex-col w-fit p-2">
      <div className="flex-1">
        <div>
          <p className="h-10 flex-1 overflow-hidden">
            <span>{id}. </span>
            {quote}
          </p>
          <p className="text-right">
            <span className="pr-10 text-amber-400"> - {author}</span>
          </p>
        </div>
        <Link to={`/quotes/${id}`} className="btn btn-soft btn-accent">watch this one
        </Link>
      </div>
    </div>
  );
};

export default Quote;
