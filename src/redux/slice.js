import { createSlice } from '@reduxjs/toolkit'
import  toast, { Toaster } from 'react-hot-toast';

export const pasteSlice = createSlice({
  name: 'paste',
  initialState: {
    paste:localStorage.getItem("paste")
    ? JSON.parse(localStorage.getItem("paste"))
    : []
  },
  reducers: {
    addToPaste: (state,action) => {
     const paste = action.payload;
     state.paste.push(paste);
     localStorage.setItem("paste",JSON.stringify(state.paste));
     toast("Paste Created Successfully")
      
    },
    upadteToPaste:(state,action) => {
      const paste = action.payload;
      const index = state.paste.findIndex((item)=>
      item._id===paste._id);

      if(index >= 0){
        state.paste[index]=paste;

        localStorage.setItem("paste",JSON.stringify(state.paste));

        toast.success("paste updated")
      }

     
    },
    resetAllPaste: (state, action) => {
      state.paste = [];
      localStorage.removeItem("paste");
      
    },
    removeFromPaste:(state,action)=>{
      const pasteId = action.payload;

      console.log(pasteId);
      const index = state.paste.findIndex((item)=>
      item._id===pasteId);

      if(index >= 0){
        state.paste.splice(index,1);

        localStorage.setItem("paste",JSON.stringify(state.paste));

        toast.success("paste deleted")
      }

    },
  },
});

// Action creators are generated for each case reducer function
export const { addToPaste, upadteToPaste, resetAllPaste,removeFromPaste } = pasteSlice.actions

export default pasteSlice.reducer