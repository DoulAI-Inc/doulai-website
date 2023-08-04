import Navbar from '@/components/Navbar'
import { useState } from 'react'
import { useRouter } from 'next/router'
import Spinner from '@/components/Spinner'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
  
export default function Page() {
    const router = useRouter()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [submitDisabled, setSubmitDisabled] = useState(false)

    const handleSubmit = async () => {
        setLoading(true)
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
                password: password.replace(" ", "")
            })
        }).then(res => res.json())

        if(data.success){
            alert("Successfully created user and emailed a verification code")
            router.push("/")
            return 
        }
              
        //Error code
        alert(`Failed to create user, encountered error: ${data.error}`)
        setLoading(false)
    }

    return (
        <div className='h-screen flex items-center'>
        <Link href={"/"}>
          <FontAwesomeIcon className="w-8 h-8 hover:text-unsaturatedPink duration-300 transition ease-in-out fixed cursor-pointer text-primaryPink top-4 right-4" icon={faXmark}></FontAwesomeIcon>
        </Link>
        <form onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
        }} className={`mt-8 w-4/5 sm:w-5/12 bg-lightGreen mx-auto px-10 py-6 text-center rounded font-playfair`}>
            <div className="primary text-center font-antiqua text-primaryPink mx-auto font-bold">
            Signup
            </div>
            <div className='text-center w-full text-primaryPink flex flex-col items-center'>
                <label htmlFor="" className="text-lg">Username:</label>
                <input required onChange={e => setUsername(e.target.value)} value={username} type="text" className='pb-0.5 border-b-2 border-primaryPink bg-inherit outline-none w-1/2' />
                <label htmlFor="" className="text-lg">Email:</label>
                <input type="email" required onChange={e => setEmail(e.target.value)} value={email} className='pb-0.5 border-b-2 border-primaryPink bg-inherit outline-none w-1/2' />
                <label htmlFor="" className="text-lg">Password:</label>
                <input required onChange={e => setPassword(e.target.value)} value={password} type="password" className='pb-0.5 border-b-2 border-primaryPink bg-inherit outline-none w-1/2' />
                <button disabled={submitDisabled} type='submit' className={`px-4 py-2 flex text-white disabled:bg-primaryPink bg-pink-300 hover:bg-pink-400 transtion duration-300 ease-in-out rounded mt-2`}>
                    {!loading ? "Submit" : <>
                    <div className='text-white mr-2 flex my-auto w-4 h-4'>
                        <Spinner></Spinner>
                    </div>
                    Loading...
                    </>}
                </button>
            </div>
              <Link href={"/auth/login"} className="mt-2  text-primaryPink flex mx-auto w-min min-w-max font-sans cursor-pointer hover:scale-105 border-primaryPink border-b-0 hover:border-b-2 duration-300 ease-in-out transition font-bold">
                Login
              </Link>
        </form>
        </div>
  )
}