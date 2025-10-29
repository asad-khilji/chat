import './App.css';
import getGPTResponse from"./openai"
import React, { useState } from 'react';

function App() {
  const [response, setResponse] = useState("")
  const [prompt, setPrompt] = useState(null)
  const handleSubmit = async(e) => {
    e.preventDefault()
    const result = await getGPTResponse(prompt)
    setResponse(result)
  }
  return (
    <div className="App">
      <form onSubmit={handleSubmit}>
        <input type="text" name="prompt" id="prompt" onChange={(e) => setPrompt(e.target.value)}/>
        <button type='submit'>Submit</button>
      </form>
      <div>{response}</div>
    </div>
  );
}

export default App;
