import { Copy, Download } from "lucide-react";
import { useState } from "react";

function OutputSection({ outputInput, isLoading }) {
  const [isCopied, setIsCopied] = useState(false);

  function handleCopyText(value) {
    if (!value) return;
    try {
      window.navigator.clipboard.writeText(value);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy text: ", error);
      setIsCopied(false);
    }
  }

  function handleDownload (text){
    if(!text) return
    const blob = new Blob([text],{type:"text/plain;charset=utf=8"})

    const url = URL.createObjectURL(blob)

    const a = document.createElement('a')
    a.href = url
    a.download = "transformed.txt"
    document.body.append(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

  }

  return (
    <div className="shadow-md rounded-md backdrop-blur-2xl  bg-white py-4 px-4 w-full dark:bg-gray-900">
      <div className="flex justify-between items-center">
        <p className="text-sm text-black font-semibold tracking-normal leading-5 font-serif dark:text-white">
          Transformed Text
        </p>
        {!isLoading && outputInput && (
          <div className="flex gap-2.5">
            <div
              className="flex gap-1.5 py-1.5 px-2 bg-gray-200 items-center rounded-md cursor-pointer"
              onClick={() => handleCopyText(outputInput)}
            >
              <Copy className="h-3 w-3" />
              <span className="text-xs">{isCopied ? "Copied" : "Copy"}</span>
            </div>
            <div className="flex gap-1.5 py-1.5 px-2 bg-gray-200 items-center rounded-md cursor-pointer" onClick={()=>handleDownload(outputInput)}>
              <Download className="h-3 w-3" />
              <span className="text-xs">Download</span>
            </div>
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="flex h-full justify-center items-center">
          <p className="text-lg font-normal text-gray-500">
            Transforming your content.....
          </p>
        </div>
      ) : (
       <>
        <textarea
          value={outputInput}
          className="h-64 ring-1 ring-gray-200 w-full rounded-md p-2  mt-4 dark:text-white focus:border-none outline-none"
          placeholder="Your transformed content will appear here..."
        />
         <div  className="text-xs font-sans text-start text-gray-400" >
        {outputInput?.length} characters
      </div>
       
       </>
      )}
    </div>
  );
}

export default OutputSection;
