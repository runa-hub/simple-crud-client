import React from "react";
import { Link } from "react-router";

const LatestCard = ({ latest }) => {
  const { image, title, price_min, _id } = latest;
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 hover:shadow-lg transition duration-300">
      {image && (
        <img
          src={image}
          alt={name}
          className="w-full h-56 object-cover rounded-xl mb-3"
        />
      )}
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
      <p className="text-gray-600 mb-3">
        Price: <span className="font-medium"> ${price_min}</span>
      </p>

      <Link
        to={`/bookDetails/${_id}`}
        className="inline-block bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
      >
        View Details
      </Link>
    </div>
  );
};

export default LatestCard;
