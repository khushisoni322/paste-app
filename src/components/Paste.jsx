import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPaste } from '../redux/slice';
import toast from 'react-hot-toast';

const Paste = () => {
 const paste = useSelector((state)=>state.paste.paste);

 const [searchTerm,setsearchTerm]=useState('');

 const dispatch = useDispatch();

 const filterdData = paste.filter((paste)=>paste.title.toLowerCase().includes(searchTerm.toLowerCase())
);
 
function handleDelete(pasteId){
  dispatch(removeFromPaste(pasteId));
}





  return (
    <div>
      <input type="search"
      className='p-2 rounded-2xl min-w-96 mt-5 border-2'
      placeholder='search here'
      value={searchTerm}
      onChange={(e)=>setsearchTerm (e.target.value)} />

      <div className='flex flex-col gap-6 mt-6'>
        {
          filterdData.length > 0 &&
          filterdData.map(
            (paste)=>{

              return(
                <div className='border rounded-2xl' key={paste?._id}>
                  <div>
                    {paste.title}
                  </div>
                  <div>
                    {paste.content}
                  </div>
                  <div className='flex flex-row gap-4 place-content-evenly  text-blue-700'>
                    <button >
                      <a href={`/?pasteId=${paste?._id}`}>
                      Edit
                      </a>
                    </button>
                    
                    <button>
                      <a href={`/paste/${paste?._id}`}>
                      View</a>
                      
                    </button>

                    <button onClick={()=>handleDelete(paste?._id)}>
                      Delete
                    </button>

                    <button onClick = {()=>{
                      navigator.clipboard.writeText(paste?.content)
                      toast.success("copied to clipboard")
                    }}>
                      Copy
                    </button>
                    
                   
                  </div>
                  <div>
                    {paste.createdAt}
                  </div>
                </div>
              )
            }
          )
        }

      </div>
    </div>
  )
}

export default Paste
