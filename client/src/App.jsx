import React, { useEffect, useState } from "react";
import { BookOpen, FileText, RefreshCcw, Sun, Wand2 } from "lucide-react";
import { Moon } from "lucide-react";
import ModeOption from "./components/ModeTabs";
import OutputSection from "./components/OutputSection";
import InputSection from "./components/InputSection";
import useCustomStates from "./hooks/use-custom-states";
  import { toast, ToastContainer } from 'react-toastify';

const API_URL = "http://localhost:5000/api/v1/transform";
function App() {
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    urlInput,
    setUrlInput,
    textInput,
    setTextInput,
    outputInput,
    mode,

    setMode,
    setOutputInput,
    inputMode,
    setInputMode,
  } = useCustomStates();

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") setIsDark(true);
  }, []);

 
useEffect(() => {
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}, [isDark]);


  const handleTransformTextFunc = async () => {
    if (inputMode === "text" && !textInput?.trim()) {
      console.log("no text provided");
      toast.error("No text or url provided ")
      return;
    }

    if (inputMode === "url" && !urlInput?.trim()) {
      console.log("no url provided");
      return;
    }

    setOutputInput("");
    setIsLoading(true);
    console.log("ok", inputMode);

    try {
      const response = await fetch(`${API_URL}`,{
        headers:{'content-type':"application/json"},
        method:'POST',
        body:JSON.stringify({
          text: inputMode === 'text'? textInput : undefined,
          url: inputMode === 'url'? urlInput : undefined,
          mode
        })
      })

      if(!response.ok){
         const error =  await response.json()
         throw new Error(error.error || 'Failed to transformText')
      }

      const data = await response.json()
        setOutputInput(data.transformText)

      // setTextInput("");
      // setUrlInput("");
    } catch (error) {
      console.error(
        error instanceof Error ? error?.message : "Something went wrong"
      );
    }finally{
      setIsLoading(false)
    }
  };

  return (
    <div className=" font-serif bg-white transition-all bg-gradient-to-t from-gray-100 via-slate-200 to-slate-100 min-h-screen w-full dark:bg-gradient-to-r dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 ">
      <div className="max-w-7xl mx-auto  relative container px-4 py-8">
        <header className="mb-12 flex justify-between items-center">
          <div className="items-center gap-4 flex">
            <div className="relative">
              {/* <div className="absolute inset-0  bg-gradient-to-br from-blue-400 to-cyan-300 rounded-2xl blur-lg opacity-60"></div> */}
              <div className="flex gap-3 items-center">
                <div className="relative p-3  bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl shadow-lg">
                  <Wand2 className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-medium tracking-normal font-serif dark:text-white">
                    AI Content Rewriter
                  </h3>
                  <p className="md:text-sm text-xs text-gray-700 dark:text-gray-400">
                    Transform your content with AI-powered intelligence
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            onClick={() => setIsDark(!isDark)}
            className="rounded-md shadow-xl bg-gray-300 dark:bg-gray-700 p-2 cursor-pointer transition-all"
          >
            {isDark ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-black" />
            )}
          </div>
        </header>
        <div className="rounded-xl shadow backdrop-blur-2xl bg-white dark:text-white w-full xl:px-6 xl:py-6 py-4 px-4 dark:bg-gray-900">
          <h2 className="text-lg font-medium font-serif tracking-normal ">
            Choose Transformation Mode
          </h2>

          <ModeOption setMode={setMode} />
        </div>

        <div className="mt-4 gap-6 flex justify-center w-full flex-col md:flex-row">
          <InputSection
            urlInput={urlInput}
            setUrlInput={setUrlInput}
            textInput={textInput}
            setTextInput={setTextInput}
            inputMode={inputMode}
            setInputMode={setInputMode}
          />
          <OutputSection outputInput={outputInput} isLoading={isLoading} />
        </div>
        <div className="flex w-full justify-center mt-5">
          <button
            type="submit"
            onClick={handleTransformTextFunc}
            className=" flex  gap-2 items-center justify-center w-48 p-3  bg-gradient-to-br from-blue-600 to-cyan-500 rounded-[8px] shadow-lg cursor-pointer"
          >
            <Wand2 className="h-5 w-5 text-white" />
            <span className="text-sm  text-white">{isLoading ? "Transforming....": "Transform Your text"}</span>
          </button>
        </div>
      </div>


       <ToastContainer position="center" />
    </div>
  );
}

export default App;
