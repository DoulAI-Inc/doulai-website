import { Sacramento, Playfair } from 'next/font/google'
import Navbar from '@/components/Navbar'
import { useState } from 'react'

const sacramento = Sacramento({
    subsets: ["latin"],
    weight: "400"
  })
  
  const playfair = Playfair({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800", "900"]
  })
  
export default function Page() {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async () => {
        let data = await fetch("/api/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                email,
                password
            })
        })
        if(data.success) alert("Successfully created user!")
    }
    
    return (
        <div>
        <Navbar></Navbar>
        <div className="text-center text-white mt-32">
            <div className={`text-7xl ${sacramento.className}`}>DoulAi</div>
            <div className="text-xl w-1/4 mx-auto">Your comprehensive guide to a healthy pregnancy</div>
        </div>
        <div className={`mt-8 w-5/12 bg-lightGreen mx-auto px-10 py-6 text-center rounded ${playfair.className}`}>
            <div className="text-2xl mx-auto font-bold">
            Signup
            </div>
            <form onSubmit={handleSubmit} className='text-center w-full flex flex-col items-center'>
                <label htmlFor="" className="text-lg">Username:</label>
                <input onChange={e => setUsername(e.target.value)} value={username} type="text" className='border-b-2 bg-inherit outline-none w-1/2' />
                <label htmlFor="" className="text-lg">Email:</label>
                <input onChange={e => setEmail(e.target.value)} value={email} type="text" className='border-b-2 bg-inherit outline-none w-1/2' />
                <label htmlFor="" className="text-lg">Password:</label>
                <input onChange={e => setPassword(e.target.value)} value={password} type="password" className='border-b-2 bg-inherit outline-none w-1/2' />
                <button type='submit' className='px-4 py-2 text-white bg-primaryPink hover:bg-pink-400 transtion duration-300 ease-in-out rounded mt-2'>
                    Submit
                </button>
            </form>
        </div>
        </div>
  )
}