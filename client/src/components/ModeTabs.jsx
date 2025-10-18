import React, { useState } from "react";
import { FileText, RefreshCcw, BookOpen } from "lucide-react";

const ModeOption = ({setMode}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const options = [
    {
      title: "Summarize",
      desc: "Simplify text to key points",
      icon: <FileText className="text-black" />,
    },
    {
      title: "Rephrase",
      desc: "Rewrite with different words",
      icon: <RefreshCcw className="text-black" />,
    },
    {
      title: "Simplify",
      desc: "Use simple words",
      icon: <BookOpen className="text-black" />,
    },
  ];

  function handleToggleMode(index, value) {
    setActiveIndex(index);
    setMode(value.toLocaleLowerCase())
   
  }

  return (
    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-2">
      {options.map((opt, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={opt.title}
             role="button"
            tabIndex={0}
            onClick={() => handleToggleMode(index, opt.title)}
            className={`cursor-pointer rounded-md flex flex-col gap-3 py-5 justify-center items-center ring-1 transition-all duration-200 ${
              isActive
                ? "bg-blue-500 ring-white scale-100 dark:bg-blue-500"
                : "bg-white ring-gray-400 hover:scale-101  hover:bg-gray-50 dark:bg-gray-900 dark:hover:bg-gray-900"
            }`}
          >
            <div
              className={`flex justify-center items-center rounded-md py-2 px-3 ${
                isActive ? "bg-gray-100" : "bg-gray-100"
              }`}
            >
              {opt.icon}
            </div>
            <div className="flex flex-col items-center text-center">
              <h3
                className={`text-lg font-semibold font-serif  ${
                  isActive ? "text-white" : "text-black dark:text-white"
                }`}
              >
                {opt.title}
              </h3>
              <p
                className={`text-base font-normal ${
                  isActive ? "text-gray-300" : "text-gray-700"
                }`}
              >
                {opt.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ModeOption;
