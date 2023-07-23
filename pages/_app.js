import '@/styles/globals.css'
import { Inter } from 'next/font/google'
import { useRouter } from 'next/router'
import { useEffect, useRef } from 'react'

const inter = Inter({ subsets: ['latin'] })

export default function App({ Component, pageProps }) {
  let intervalRef = useRef()
  const router = useRouter()

  const update = async () => {
    console.log("Fetching")
    let data = await fetch("/api/updates").then(res => res.json())
    console.log(data)
    // router.reload()
  }

  useEffect(()=> {
    update()
    intervalRef.current = setInterval(update, 30000)
    return () => clearInterval(intervalRef.current)
  }, [])

  return (
      <Component {...pageProps} />
  )
}
