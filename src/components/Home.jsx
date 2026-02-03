import React, { useEffect, useState } from 'react'
import { data, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { addToPaste } from "../redux/slice";


const Home = () => {
    const [title,setTitle] = useState('');
    const [value,setValue] =useState('');
    const [searParams,setSearchParams]=useSearchParams();
    const pasteId = searParams.get("pasteId");

    const dispatch = useDispatch();
       const allpaste = useSelector((state)=> state.paste.paste);

       useEffect(()=>{
        if(pasteId){
          const paste = allpaste.find((p)=>p._id===pasteId);
          setTitle(paste.title);
          setValue(paste.content);
        }
        
      },[pasteId])

     function createPaste(){
      const paste = {
        title:title,
        content: value,
        _id: pasteId ||
              Date.now().toString(36),
              createdAt:new Date().toISOString(),

      }

      

      if (pasteId){
        //update
        dispatch(updateToPaste(paste));

      }
      else{
        //create
        dispatch(addToPaste(paste));
      }
      // after create and delete they are remove from that page so 
        setTitle('');
        setValue('');
        setSearchParams({});

     }


  return (
    <div >
      {/* title track */}
      <div className="w-full max-w-600px xl:max-w-[800px]flex flex-col gap-4 mt-6">
      <input type="text"
      className='p-2 rounded-2xl mt-5 text-base sm:text-lg border-2 '
      placeholder='enter title here'
      value={title}
      onChange={(e)=>setTitle(e.target.value)}
      />
         {/* button track */}
        <button onClick={createPaste}
         className='ml-8  mt-5 border-2 rounded-xl gap-3 bg-blue-600 hover:bg-blue-800   sm:w-auto px-6 py-2 '> 
          {/* by conditional rendering */}
        {
            pasteId ? "Update My Paste" :"Create My Paste"
        }
      </button>
      </div>
           {/* value track */}
      <div className='mt-8'>
         <textarea className='border-2 rounded-xl mt-6 min-w-96 p-4 w-full text-base sm:text-lg' 
           value={value}
           placeholder='enter content here'
           onChange={(e)=>setValue(e.target.value)}
           rows={20}>

           </textarea>
      </div>
      
    </div>
      
    
  );
}

export default Home
