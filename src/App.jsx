import React, { useState } from 'react';

const App = () => {

  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask= [...task];

    copyTask.push({title,details})

    setTask(copyTask)


    setTitle('');
    setDetails('');
  };

  const deleteNote = (idx)=>{
    const copyTask = [...task];
     
    copyTask.splice(idx,1)

    setTask(copyTask)
  }

  return (
    <div className='h-screen lg:flex'>
      

      <form onSubmit={submitHandler} className='flex gap-4 lg:w-1/2 p-10 flex-col items-start'>
         
        <h1 className='w-full text-center  py-5 font-bold text-5xl'>My Notes</h1>

        <input
          className='font-medium w-full px-5 py-2 border-2 rounded'
          type="text" 
          required
          placeholder='Enter Title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className='font-medium w-full h-25 px-5 py-2 border-2 rounded'
          placeholder='Enter your notes here..'
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}  // ✅ fixed
        ></textarea>

        <button
          className='active:bg-blue-200 w-full px-5 py-2 border-2 rounded bg-blue-700 font-bold text-white'>
          Add Note
        </button>

      </form>

      <div className='lg:w-1/2 lg:border-l-2 p-10'>
       <h1 className='text-4xl font-bold'>Recent Notes</h1>
       <div className='flex flex-wrap gap-5 mt-10 h-[90%] overflow-auto'>
        
        {task.map(function(elem,idx){

          return  <div key={idx} className=' flex flex-col justify-between items-start h-52 w-42 rounded-2xl bg-gray-900 p-4 text-white'>
          <div>
            <h3 className='leading-tight font-bold text-center text-xl'>{elem.title}</h3>
            <p className='mt-3 leading-tight text-gray-400'>{elem.details}</p>
          </div>
          <button onClick={() =>{
            deleteNote(idx)
          }} className='w-full active:scale-95 bg-red-600 rounded-2xl cursor-pointer'>Delete</button>
          </div>
        })}

       </div>
      </div>

    </div>
  );
};

export default App;