import React from 'react'
import {useState} from 'react'
import './App.css'
const App = () => {
  const [urls, setUrls] = useState(null)
  const [input, setInput] = useState("")
  const [currentUrl, setCurrentUrl] = useState(null);
  return (
    <div>App</div>
  )
}

export default App