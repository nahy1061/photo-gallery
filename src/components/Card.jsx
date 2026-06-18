import React from "react";

const Card = (props) => {
  return (
    <a href={props.el.url} target="_blank" rel="noreferrer noopener">
      <div className="group cursor-pointer">
        <div className="relative h-48 w-full bg-gray-800 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-2xl hover:scale-105 border border-gray-700 hover:border-amber-400">
          <img
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            src={props.el.download_url}
            alt={`Photo by ${props.el.author}`}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
        </div>
        <h2 className="font-bold text-sm mt-3 text-gray-300 group-hover:text-amber-400 transition-colors duration-300 truncate">
          {props.el.author}
        </h2>
      </div>
    </a>
  );
};

export default Card;
