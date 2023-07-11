import { Sacramento, Playfair } from 'next/font/google'
import Navbar from '@/components/Navbar'

const sacramento = Sacramento({
    subsets: ["latin"],
    weight: "400"
  })
  
  const playfair = Playfair({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"]
  })
  
export default function Page() {
  return (
    <div>
      <Navbar></Navbar>
      <div className="text-center text-white mt-32">
        <div className={`text-7xl ${sacramento.className}`}>DoulAi</div>
        <div className="text-xl w-1/4 mx-auto">Your comprehensive guide to a healthy pregnancy</div>
      </div>
      <div className={`mt-8 w-5/12 bg-lightGreen mx-auto px-10 py-6 text-center rounded ${playfair.className}`}>
        <div className="text-2xl mx-auto">
          Login
        </div>
      </div>
    </div>
  )
}