import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from "./components/Card";
import PageButtons from "./components/PageButtons";

const App = () => {
  // Use State
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  // Function (Get Data)
  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=15`,
    );
    setUserData(response.data);
    console.log(userData);
  };

  // Use Effect Method
  useEffect(
    function () {
      getData();
    },
    [index],
  );

  // Data Member
  let printUserData = userData.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-400 mx-auto mb-4"></div>
              <h3 className="text-gray-400 text-lg font-semibold">
                Loading images...
              </h3>
            </div>
          </div>
        )

  // Conditional Statement
  if (userData.length > 0) {
    printUserData = userData.map(function (el, idx) {
      return (
        <div key={idx}>
          <Card el={el} />
        </div>
      );
    });
  }

  // ---- Main Return ----
  return (
    <div className="bg-linear-to-br from-gray-900 via-black to-gray-900 h-screen text-white flex flex-col">
      {/* Header */}
      <div className="px-6 py-6 border-b border-gray-700 shadow-lg">
        <h1 className="text-3xl lg:text-4xl font-bold bg-linear-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent">
          Photo Gallery
        </h1>
        <p className="text-gray-400 text-sm mt-1">Explore beautiful images</p>
      </div>

        {/* Gallery Grid */}
        <div className="flex-1 overflow-auto scrollbar-none relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
          {printUserData}
        </div>

      {/* Pagination Buttons  */}
      <div className="border-t border-gray-700 shadow-lg">
        <PageButtons
          index={index}
          setIndex={setIndex}
          setUserData={setUserData}
        />
      </div>
    </div>
  );
};

export default App;
