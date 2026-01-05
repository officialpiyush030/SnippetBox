import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { removeFromPaste } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Pastes = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = (() => {
    console.time("filter");
    const result = pastes.filter((paste) =>
      paste.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    console.timeEnd("filter");
    return result;
  })();


  function handledelete(pasteid) {
    dispatch(removeFromPaste(pasteid));
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Search Bar */}
      <input
        type="search"
        className="mt-4 pl-2 bg-black text-white focus:outline-none rounded-2xl p-2 w-[60%]"
        value={searchTerm}
        placeholder="Search here"
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Paste Cards */}
      <div className="mt-5 w-[60%] flex flex-col gap-3">
        {filteredData.length > 0 &&
          filteredData.map((paste) => {
            return (
              <div
                key={paste?._id}
                className="border-2 border-black rounded-2xl bg-black flex justify-between p-4 items-start"
              >
                {/* Left: Title + Content */}
                <div className="flex flex-col gap-2 max-w-[70%]">
                  <h2 className="text-xl font-bold text-white">
                    {paste.title}
                  </h2>
                  <p className="text-gray-300 line-clamp-3">{paste.content}</p>
                </div>

                {/* Right: SVG Buttons + Date */}
                <div className="flex flex-col gap-2 items-end">
                  <div className="flex  gap-2">
                    {/* Edit */}
                    <button onMouseDown={(e) => e.preventDefault()}>
                      <NavLink
                        to={`/?pasteid=${paste?._id}`}
                        // className="bg-gray-800 hover:bg-gray-700 p-2 rounded flex justify-center items-center"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-5 h-5 text-white"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16.862 3.487l3.651 3.65m-2.036-2.035L7.5 17.5H3v-4.5L16.477 1.452z"
                          />
                        </svg>
                      </NavLink>
                    </button>

                    {/* View */}
                    <button onMouseDown={(e) => e.preventDefault()}>
                      <NavLink
                        to={`/pastes/${paste?._id}`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-5 h-5 text-white"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      </NavLink>
                    </button>

                    {/* Delete */}
                    <button
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handledelete(paste?._id)}
                      className="bg-red-700 hover:bg-red-600 p-2 rounded flex justify-center items-center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5 text-white"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>

                    {/* Copy */}
                    <button
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        navigator.clipboard.writeText(paste?.content);
                        toast.success("Copied to Clipboard");
                      }}
                      className="bg-gray-800 hover:bg-gray-700 p-2 rounded flex justify-center items-center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5 text-white"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8 7V3h8v4M5 7h14v14H5V7z"
                        />
                      </svg>
                    </button>

                    {/* Share */}
                    <button
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        toast.success("Link copied for sharing");
                      }}
                      className="bg-gray-800 hover:bg-gray-700 p-2 rounded flex justify-center items-center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5 text-white"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 12v.01M12 12v.01M20 12v.01M4 12a8 8 0 018-8v0a8 8 0 018 8v0a8 8 0 01-8 8v0a8 8 0 01-8-8z"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Date */}
                  <span className="text-gray-400 text-xs mt-1">
                    {paste.date ? formatDate(paste.date) : ""}
                  </span>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Pastes;
