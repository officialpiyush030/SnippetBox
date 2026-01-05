import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {  useSearchParams } from 'react-router-dom'
import { addToPaste, updateToPaste } from '../redux/pasteSlice'

const Home = () => {
  const [title,settitle]=useState("")
  const [value,setvalue]=useState("")
  const [params,setparams]=useSearchParams();
  const pasteid=params.get("pasteid");
  const dispatch=useDispatch();
  const allpaste=useSelector((state)=>state.paste.pastes)
  useEffect(()=>{
    if(pasteid){
      const paste=allpaste.find((p)=>p._id===pasteid);
      settitle(paste.title)
      setvalue(paste.content)
    }
  },[pasteid])
  function createpaste(){
    const paste = {
      title: title,
      content: value,
      _id: pasteid || Date.now().toString(36),
      date: new Date().toISOString(),
    };
    if(pasteid){
      dispatch(updateToPaste(paste))
    }
    else{
      dispatch(addToPaste(paste))
    }
    setvalue("");
    settitle("");
    setparams({});
  }
  return (
    <div className="w-full">
      <div className=" flex place-content-evenly">
        <input
          className="w-[40%] border-2 rounded-xl pl-2 bg-black border-black focus:border-none focus:outline-none"
          type="text"
          placeholder="Enter title here"
          value={title}
          onChange={(e) => settitle(e.target.value)}
        />
        <button
          className="
             bg-gray-800 hover:bg-gray-700 
             text-white focus:border-none
             focus:outline-none focus:ring-0"
          onMouseDown={(e) => e.preventDefault()}
          onClick={createpaste}
        >
          {pasteid ? "Update" : "Create"}
        </button>
      </div>
      <div className="flex justify-center w-full">
        <textarea
          className="min-w-[67%] p-4   rounded-xl ml-5 mt-3 border-2 border-black focus:outline-none focus:border-none bg-black"
          value={value}
          placeholder="Enter content for paste"
          onChange={(e) => setvalue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  );
}

export default Home
