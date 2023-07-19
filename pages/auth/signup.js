import Navbar from '@/components/Navbar'
import { useState } from 'react'
import { useRouter } from 'next/router'
  
export default function Page() {
    const router = useRouter()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(true)

    const handleSubmit = async () => {
        setUsername("")
        setEmail("")
        setPassword("")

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
        }).then(res => res.json())

        if(data.success){
            alert("Successfully created user and emailed a verification code")
            router.push("/")
            return 
        }
              
        //Error code
        alert(`Failed to create user, encountered error: ${data.error}`)
    }

    return (
        <div>
        <Navbar></Navbar>
        <div className="text-center text-white mt-32">
            <div className="text-7xl font-sacramento">DoulAi</div>
            <div className="text-xl w-1/4 mx-auto">Your comprehensive guide to a healthy pregnancy</div>
        </div>
        <div className={`mt-8 w-5/12 bg-lightGreen mx-auto px-10 py-6 text-center rounded font-playfair`}>
            <div className="text-2xl mx-auto font-bold">
            Signup
            </div>
            <div className='text-center w-full flex flex-col items-center'>
                <label htmlFor="" className="text-lg">Username:</label>
                <input required onChange={e => setUsername(e.target.value)} value={username} type="text" className='border-b-2 bg-inherit outline-none w-1/2' />
                <label htmlFor="" className="text-lg">Email:</label>
                <input required onChange={e => setEmail(e.target.value)} value={email} type="email" className='border-b-2 bg-inherit outline-none w-1/2' />
                <label htmlFor="" className="text-lg">Password:</label>
                <input required onChange={e => setPassword(e.target.value)} value={password} type="password" className='border-b-2 bg-inherit outline-none w-1/2' />
                <button onClick={handleSubmit} className={`px-4 py-2 text-white disabled:bg-primaryPink bg-pink-300 hover:bg-pink-400 transtion duration-300 ease-in-out rounded mt-2`}>
                    Submit
                </button>
            </div>
        </div>
        </div>
  )
}