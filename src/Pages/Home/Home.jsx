import React from "react";
import LatestBooks from "../LatestBooks/LatestBooks";
const latestPromies = fetch("http://localhost:3000/latest-books").then((res) =>
  res.json()
);
const Home = () => {
  return (
    <div>
      <LatestBooks latestPromies={latestPromies}></LatestBooks>
    </div>
  );
};

export default Home;
