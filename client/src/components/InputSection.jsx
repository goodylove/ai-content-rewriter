import { FileText, Link } from 'lucide-react'
import React, { useState } from 'react'


 const Tab =[
    {
      text: 'Text Input',
      icon: <FileText className=' w-5 h-5'/>
    },
     {
      text: 'Url Input',
      icon: <Link className=' w-5 h-5'/>
    }
  ]
function InputSection({
    setUrlInput,
    textInput,
    setTextInput,
    urlInput,
    setInputMode,
    
    }) {
const [activeTab,setActiveTab] = useState(0)

const [text,setText] = useState('')
const maxLength = 15000
 
  return (
    <div className='shadow-md rounded-md backdrop-blur-2xl  bg-white py-4 px-4 w-full dark:bg-gray-900'>
     <p className='text-sm text-black font-semibold tracking-normal leading-5 font-serif dark:text-white'>Input</p>
     <div className='my-4 bg-gray-200 dark:bg-gray-800 py-1 px-1 rounded-md flex gap-4' >

      {Tab.map((tab,idx)=>(
      <div className='flex justify-center   flex-1 w-full '>
         <button
         key={`tab-${idx}`}
      aria-label={activeTab === 0 ? "switch text input " :activeTab === 1 ? "switch link input":"" }
      onClick={()=>{
        setActiveTab(idx);
        if(tab.text.toLocaleLowerCase() === "text input"){
          setInputMode('text')
        }
        else{
          setInputMode('url')
        }
        
       }}
      className={` justify-center flex gap-2 w-full py-2  dark:text-white px-2 ${activeTab === idx ? "bg-white rounded-md shadow-md  dark:bg-blue-500 dark:text-white ": "bg-gray-200 dark:bg-gray-800"} cursor-pointer`}
      >
        {tab.icon}
        <span className='text-blue-500 dark:text-white text-sm font-medium font-serif'>{tab.text}</span>
      </button>
      </div>
      ))}
     
     </div>
     {activeTab === 0 &&     <div>
       <textarea maxLength={maxLength} value={textInput} onChange={(e)=>{
        setTextInput(e.target.value);
        setText(e.target.value)
       }} className='h-64 ring-1 ring-gray-200 w-full rounded-md p-2  dark:text-white' placeholder='Past text here to transform it.... '  />
        {/* <div
        className={` 
`}
      >
        {text.length}/{maxLength}
      </div> */}
      <div  className="text-xs font-sans text-start text-gray-400" style={{ textAlign: "right", fontSize: "12px", color: text.length === maxLength ? "red" : "gray" }}>
        {text.length}/{maxLength}
      </div>
      </div>}
     {activeTab === 1 &&     <div className='flex gap-2 flex-col relative'>
       <input value={urlInput} onChange={(e)=>setUrlInput(e.target.value)} className=' ring-1 ring-gray-200 w-full rounded-md px-7 py-2  dark:text-white' placeholder='Past text here to transform it.... ' />
      <Link className='h-4 w-4 absolute top-3 left-2 dark:text-white' />
       <p className='text-sm text-gray-400'>Enter a url to fetch and transform its content</p>
    </div>}
    </div>
  )
} 

export default InputSection
