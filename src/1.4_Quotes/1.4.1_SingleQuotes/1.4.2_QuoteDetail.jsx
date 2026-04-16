import React from "react";
import { Link, useLoaderData, useNavigate } from "react-router";

const QuoteDetail = () => {
  const { id, quote, author } = useLoaderData();
  //   { id, quote, author }

  const nav = useNavigate();
//   const handleNav = () => {
//     nav("/quotes");
//   };

  return (
    <div>
      <div className="relative flex flex-col w-fit p-2">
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
          <button className="btn btn-soft btn-warning" onClick={() => nav(-1)}>Go Back</button>
        </div>
      </div>
    </div>
  );
};

export default QuoteDetail;
