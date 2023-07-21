import '@/styles/globals.css'
import { Inter } from 'next/font/google'
import { useEffect, useRef } from 'react'

const inter = Inter({ subsets: ['latin'] })

export default function App({ Component, pageProps }) {
  let intervalRef

  const update = async () => {
    console.log("Fetching")
    let data = await fetch("/api/updates").then(res => res.json())
    console.log(data)
  }

  useEffect(()=> {
    update()
    intervalRef = setInterval(update, 30000)
    return () => clearInterval(intervalRef)
  }, [])

  return (
      <Component {...pageProps} />
  )
}
