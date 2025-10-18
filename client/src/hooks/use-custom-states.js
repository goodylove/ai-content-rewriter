import React, { useState } from "react";

export default function useCustomStates() {
  const [urlInput, setUrlInput] = useState("");
  const [textInput, setTextInput] = useState("");
  const [outputInput, setOutputInput] = useState("");
  const [mode, setMode] = useState("summarize");
  const [inputMode, setInputMode] = useState("text");

  return {
    urlInput,
    setUrlInput,
    textInput,
    setTextInput,
    outputInput,
    setOutputInput,
    mode,
    setMode,
    inputMode,
    setInputMode,
  };
}
