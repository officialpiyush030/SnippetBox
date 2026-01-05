import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const Viewpaste = () => {
  const { id } = useParams();
  const allpaste = useSelector((state) => state.paste.pastes);

  const paste = allpaste.find((p) => p._id === id);

  if (!paste) {
    return (
      <div className="text-center text-red-500 mt-10">Paste not found</div>
    );
  }

  return (
    <div className="w-full">
      {/* Title */}
      <div className="flex justify-center mt-4">
        <input
          className="w-[40%] border-2 rounded-xl pl-3 py-2 
                     bg-black text-white border-black 
                     focus:outline-none"
          type="text"
          value={paste.title}
          disabled
        />
      </div>

      {/* Content */}
      <div className="flex justify-center w-full">
        <div className="relative min-w-[70%] ml-5 mt-5">
          {/* Copy SVG Button */}
          <button
             className="absolute top-3 right-3 p-2 rounded 
             bg-gray-800 hover:bg-gray-700 
             text-white focus:border-none
             focus:outline-none focus:ring-0"
            onMouseDown={(e) => e.preventDefault()}
              title="Copy"
              onClick={() => navigator.clipboard.writeText(paste.content)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 7.5V6.108c0-1.135.845-2.098 1.98-2.192
                   1.26-.105 2.542-.166 3.77-.182
                   1.28-.016 2.56.038 3.83.162
                   1.136.111 1.99 1.083 1.99 2.22V15.75
                   M8.25 7.5H6.108c-1.135 0-2.098.845-2.192 1.98
                   -.105 1.26-.166 2.542-.182 3.77
                   -.016 1.28.038 2.56.162 3.83
                   .111 1.136 1.083 1.99 2.22 1.99H15.75
                   c1.137 0 2.11-.854 2.22-1.99
                   .124-1.27.178-2.55.162-3.83
                   -.016-1.228-.077-2.51-.182-3.77
                   -.094-1.135-1.057-1.98-2.192-1.98H8.25Z"
              />
            </svg>
          </button>

          <textarea
            className="w-full p-4 rounded-xl border-2 border-black 
                       bg-black text-white resize-none
                       focus:outline-none"
            value={paste.content}
            rows={20}
            disabled
          />
        </div>
      </div>
    </div>
  );
};

export default Viewpaste;

