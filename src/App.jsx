import { useState } from 'react'
import './App.css'
import { URL } from './constants'

function App() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState(undefined)



  const askQuestion = async () => {
    try {
      const payload = {
        content: [
          {
            parts: [{ text: question || 'Explain how AI works' }]
          }
        ]
      }

      const response = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await response.json()
      console.log(data.candidates[0].content[0].parts[0].text)
      setAnswer(data.candidates[0].content[0].parts[0].text)
    } catch (err) {
      console.error('Request failed', err)
    }
  }

  return (
    <div className='grid grid-cols-5 h-screen text-center'>
      <div className='col-span-1 bg-zinc-800'></div>

      <div className='col-span-4 p-10'>
        <div className='container h-110'>
          
          {answer}
        </div>
        <div className='bg-zinc-800 w-1/2 text-white m-auto rounded-4xl border border-zinc-400 flex h-16 items-center justify-between px-5'>
          <input
            type='text'
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            className='w-full h-full p-3 outline-none'
            placeholder='Ask me anything'
          />
          <button onClick={askQuestion}>Ask</button>
        </div>
      </div>
    </div>
  )
}

export default App
