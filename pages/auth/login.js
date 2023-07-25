import Navbar from '@/components/Navbar'
import { useState } from 'react'
import { useRouter } from 'next/router'
import Spinner from '@/components/Spinner'

export default function Page() {
  const router = useRouter()
  const [usernameOrEmail, setUsernameOrEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitDisabled, setSubmitDisabled] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setLoading(true)
    setSubmitDisabled(true)
    setUsernameOrEmail("")
    setPassword("")

    let data = await fetch("/api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            usernameOrEmail,
            password
        })
    }).then(res => res.json())

    if(data.success){
      router.push("/")
      return
    }

    //error code
    setLoading(false)
    alert(`Failed to login, Error: ${data.error}`)
    setSubmitDisabled(false)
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
            Login
            </div>
            <div className='text-center w-full flex flex-col items-center'>
                <label htmlFor="" className="text-lg">Username or Email:</label>
                <input required onChange={e => setUsernameOrEmail(e.target.value)} value={usernameOrEmail} type="text" className='border-b-2 bg-inherit outline-none w-1/2' />
                <label htmlFor="" className="text-lg">Password:</label>
                <input required onChange={e => setPassword(e.target.value)} value={password} type="password" className='border-b-2 bg-inherit outline-none w-1/2' />
                <button disabled={submitDisabled} onClick={handleSubmit} className='px-4 flex py-2 text-white disabled:bg-primaryPink bg-pink-300 hover:bg-pink-400 transtion duration-300 ease-in-out rounded mt-2'>
                {!loading ? "Submit" : <>
                    <div className='text-white mr-2 flex my-auto w-4 h-4'>
                        <Spinner></Spinner>
                    </div>
                    Loading...
                    </>}
                </button>
            </div>
        </div>
    </div>
  )
}