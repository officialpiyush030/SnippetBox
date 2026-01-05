import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";
import toast from "react-hot-toast";

const initialState = {
  pastes:localStorage.getItem("pastes")?
  JSON.parse(localStorage.getItem("pastes")):
  [] 
};

export const pasteSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    addToPaste: (state,action) => {
      const paste = action.payload;
      if (!paste.title?.trim() || !paste.content?.trim()) {
        toast.error("Title and content cannot be empty");
        return;
      }  
      const isDuplicate=state.pastes.some(
        (p) =>p.title?.trim().toLowerCase() === paste.title?.trim().toLowerCase()
      )
      if(isDuplicate){
        toast.error("Paste with same title already exists");
        return;
      }
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Created Successfully");
    },
    updateToPaste: (state,action) => {
      const paste=action.payload;
      const index=state.pastes.findIndex((item)=>item._id===paste._id)
      if(index>=0){
        state.pastes[index]=paste;
        localStorage.setItem("pastes",JSON.stringify(state.pastes));
        toast.success("Paste Updated Successfully")
      }
    },
    resetAllPaste: (state, action) => {
      state.pastes=[];
      localStorage.removeItem("pastes");
    },
    removeFromPaste: (state,action) => {
      const pasteid=action.payload;
      const index=state.pastes.findIndex((item)=>item._id===pasteid);
      if(index>=0){
        state.pastes.splice(index,1);
        localStorage.setItem("pastes",JSON.stringify(state.pastes));
        toast.success("Pasted Remove Successfully");
      }
    }
  },
});

// Action creators are generated for each case reducer function
export const { addToPaste, updateToPaste, resetAllPaste, removeFromPaste } =
  pasteSlice.actions;

export default pasteSlice.reducer;
