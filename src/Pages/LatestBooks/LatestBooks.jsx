import React, { use } from "react";
import LatestCard from "../LatestCard/LatestCard";

const LatestBooks = ({ latestPromies }) => {
  const latestBooks = use(latestPromies);
  console.log(latestBooks);
  return (
    <div>
      <h1 className="text-4xl font-bold mt-4">Recent Books</h1>
      <div className="grid grid-cols-3 gap-5">
        {latestBooks.map((latest) => (
          <LatestCard key={latest._id} latest={latest}></LatestCard>
        ))}
      </div>
      <button className="btn mt-3">See All</button>
    </div>
  );
};

export default LatestBooks;
