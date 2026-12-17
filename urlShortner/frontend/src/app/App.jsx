import {useState} from 'react'
import './App.css'
import axios from 'axios'
const dummyUrls = [
  {
    shortCode: "aB12xY",
    shortUrl: "http://localhost:5000/aB12xY",
    originalUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    clicks: 124
  },
  {
    shortCode: "kL89pQ",
    shortUrl: "http://localhost:5000/kL89pQ",
    originalUrl: "https://github.com/Arnab2546A/fullstack-miniProjects",
    clicks: 87
  },
  {
    shortCode: "mN45rT",
    shortUrl: "http://localhost:5000/mN45rT",
    originalUrl: "https://www.google.com/search?q=javascript+tutorial",
    clicks: 256
  },
  {
    shortCode: "xZ78wB",
    shortUrl: "http://localhost:5000/xZ78wB",
    originalUrl: "https://react.dev/learn",
    clicks: 43
  },
  {
    shortCode: "pQ23vC",
    shortUrl: "http://localhost:5000/pQ23vC",
    originalUrl: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
    clicks: 19
  }
];

const App = () => {
  const [urls, setUrls] = useState(dummyUrls)
  const [input, setInput] = useState("")
  const [currentUrl, setCurrentUrl] = useState("");
  const [copyButton, setCopyButton] = useState(null)
  const handleGenerate=async (e)=>{
    e.preventDefault();
    console.log(input)
    try{
      const response=await axios.post('/api/url',{url:input})
      console.log(response)
      setCurrentUrl(`http://localhost:3000/${response.data.newUrl.shortCode}`)
    }
    catch(err){
      console.log(err)
    }
  }

  const handleCopy=async (url)=>{
    try{
      await navigator.clipboard.writeText(url)
    setCopyButton(url)
    console.log("copied to clipboard")
    setTimeout(() => {
      setCopyButton(null)
    }, 2500);
    }
    catch(err){
      console.log(err)
    }
  }
  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">

      <h1 className="mb-8 text-center text-3xl font-bold">URL Shortener</h1>

      <form onSubmit={handleGenerate} className="mx-auto mb-6 flex max-w-2xl gap-3">
        <input
          type="url"
          placeholder="Enter your URL"
          value={input}
          onChange={(e)=>setInput(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-blue-500"
          required
        />

        <button className="rounded-lg bg-blue-600 px-6 font-semibold hover:bg-blue-700">
          Generate
        </button>
      </form>

      { ( currentUrl &&
        <section className="mx-auto mb-10 max-w-2xl">
          <h2 className="mb-3 text-xl font-semibold">Shortened URL</h2>

          <div className="flex gap-3">
            <input
              value={currentUrl}
              readOnly
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-blue-400 outline-none"
            />

            <button
              type="button"
              onClick={()=>handleCopy(currentUrl)}
              className={`rounded-lg bg-green-600 px-5 hover:bg-green-700 ${
                (copyButton===currentUrl)?"bg-green-600 opacity-50": "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {(copyButton===currentUrl)?"Copied": "Copy"}
            </button>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-2xl">
        <h2 className="mb-5 text-2xl font-bold">Visited URLs</h2>

        {urls.length === 0 ? (
          <p className="text-slate-400">No shortened URLs yet.</p>
        ) : (
          urls.map(url => (
            <article key={url.shortCode} className="mb-4 flex items-center justify-between gap-6 rounded-lg border border-slate-700 bg-slate-900 p-5">
  <p className="font-semibold text-blue-400">{url.shortCode}</p>

  <p className="max-w-md truncate text-slate-300" title={url.originalUrl}>
    {url.originalUrl}
  </p>

  <p className="whitespace-nowrap text-slate-400">
    Clicks: <span className="font-semibold text-white">{url.clicks}</span>
  </p>

  <div className="flex shrink-0 gap-3">
    <button
      type="button"
      // onClick={() => handleCopy(url.shortUrl)}
      className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
    >
      Copy
    </button>

    <button
      type="button"
      // onClick={() => handleDelete(url.shortCode)}
      className="rounded-lg bg-red-600 px-4 py-2 hover:bg-red-700"
    >
      Delete
    </button>
  </div>
</article>
          ))
        )}
      </section>

    </div>
  )
}

export default App