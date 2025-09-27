import React from 'react';
import './Banner.css';

const Banner = ({ inProgress, resolved }) => {
  return (
    <div className="flex gap-5 flex-col sm:flex-col md:flex-col lg:flex-row justify-center p-4 mx-10">
      {/* In-Progress Card */}
      <div className="relative w-full h-60 rounded-lg shadow-lg bg-gradient-to-b from-[#422AD5] to-[#743CE7] card-banner">
        <div className="relative flex flex-col items-center justify-center h-full text-white p-4">
          <p className="text-lg font-semibold">In-Progress</p>
          <p className="text-5xl font-bold mt-2">{inProgress}</p>
        </div>
      </div>

      {/* Resolved Card */}
      <div className="relative w-full h-60 rounded-lg shadow-lg bg-gradient-to-br from-[#01827a] to-[#01827a] card-banner-resolved">
        <div className="relative flex flex-col items-center justify-center h-full text-white p-4">
          <p className="text-lg font-semibold">Resolved</p>
          <p className="text-5xl font-bold mt-2">{resolved}</p>
        </div>
      </div>
    </div>
  );
};

export default Banner;
