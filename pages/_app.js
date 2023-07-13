import '@/styles/globals.css'
import { Inter } from 'next/font/google'
import { useEffect } from 'react'

const inter = Inter({ subsets: ['latin'] })

export default function App({ Component, pageProps }) {
  return (
      <Component {...pageProps} />
  )
}
