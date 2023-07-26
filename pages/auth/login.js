import Navbar from '@/components/Navbar'
import { useState } from 'react'
import { useRouter } from 'next/router'
import Spinner from '@/components/Spinner'
import Link from 'next/link'
import Modal from "react-modal"

export default function Page() {
  const router = useRouter()
  const [usernameOrEmail, setUsernameOrEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitDisabled, setSubmitDisabled] = useState(false)
  const [forgotDisabled, setForgotDisabled] = useState(false)
  const [forgotLoading, setForgotLoading] = useState(false)
  const [loadingReset, setLoadingReset] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showingModal, setShowingModal] = useState(false)
  const [forgotEmail, setForgotEmail] = useState("")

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
            password: password.replace(" ", "")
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

  const forgotPassword = async () => {
    setForgotDisabled(true)
    setForgotLoading(true)
    setLoadingReset(true)

    let data = await fetch("/api/reset", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: forgotEmail
      })
    }).then(res => res.json())
    console.log("Reset Password Data: ", data)
    if(data.success) {
      alert(`Just sent reset email to ${forgotEmail}`)
    } else {
      alert("Something went wrong...")
    }

    setForgotDisabled(false)
    setForgotLoading(false)
    setShowingModal(false)
    setLoadingReset(false)
    // setTimeout(() => {
    // }, 5000)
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
            <form onSubmit={(e) => {
              e.preventDefault()
              handleSubmit()
            }} className='text-center w-full flex flex-col items-center'>
                <label htmlFor="" className="text-lg">Username or Email:</label>
                <input required onChange={e => setUsernameOrEmail(e.target.value)} value={usernameOrEmail} type="text" className='border-b-2 bg-inherit outline-none w-1/2' />
                <label htmlFor="" className="text-lg">Password:</label>
                <input required onChange={e => setPassword(e.target.value)} value={password} type="password" className='border-b-2 bg-inherit outline-none w-1/2' />
                  <button disabled={submitDisabled} type='submit' className='px-4 flex py-2 text-white disabled:bg-primaryPink bg-pink-300 hover:bg-pink-400 transtion duration-300 ease-in-out rounded mt-2'>
                  {!loading ? "Submit" : <>
                      <div className='text-white mr-2 flex my-auto w-4 h-4'>
                          <Spinner></Spinner>
                      </div>
                      Loading...
                      </>}
                  </button>
            </form>
            <button disabled={forgotDisabled} onClick={() => {
              setShowingModal(true)
              setForgotDisabled(true)
              setForgotLoading(true)
            }}>
              <div className="mt-2  text-rose-400 flex mx-auto w-min min-w-max font-sans cursor-pointer hover:scale-105 hover:border-primaryPink hover:border-b-2 duration-300 ease-in-out transition font-bold">
              {!forgotLoading ? "Forgot Password?" : <div className='text-primaryPink flex'>
                    <div className='text-primaryPink mr-2 flex my-auto w-4 h-4'>
                        <Spinner></Spinner>
                    </div>
                    Loading...
                    </div>}
              </div>
            </button>
        </div>
        {/* <Modal
          isOpen={showingModal}
          overlayClassName="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50"
          onRequestClose={() => setShowingModal(false)}
          ariaHideApp={false} // Added to prevent the warning about appElement not being defined
        >
          <p className="text-xl font-bold">
            Hi
          </p>
        </Modal> */}
        {
          showingModal ?
          <div className="fixed w-full left-0 top-0 h-full bg-black/30">
          <form onSubmit={(e) => {
            e.preventDefault()
            forgotPassword()
          }} className='bg-lightGreen flex flex-col px-4 py-4 w-1/4 text-center rounded mt-48 mx-auto' action="">
            <p className="text-xl font-bold">
              Email:
            </p>
            <label htmlFor="" className="text-lg">Username or Email:</label>
            <input required onChange={e => setForgotEmail(e.target.value)} value={forgotEmail} type="text" className='mx-auto border-b-2 text-center bg-inherit outline-none w-1/2 border-primaryPink' />
            <div className="flex w-min min-w-max gap-2 mx-auto">
              <button className='bg-pink-300 hover:bg-pink-400 duration-300 ease-in-out transition text-white px-2 py-1 mx-auto w-min rounded mt-4' type="submit">
              {!loadingReset ? "Submit" : <div className='text-white flex'>
                      <div className='text-white mr-2 flex my-auto w-4 h-4'>
                          <Spinner></Spinner>
                      </div>
                      Sending...
                      </div>}
              </button>
              <button onClick={() => {
                setShowingModal(false)
                setForgotDisabled(false)
                setForgotLoading(false)
              }} className='bg-red-400 hover:bg-red-500 duration-300 ease-in-out transition text-white px-2 py-1 mx-auto w-min rounded mt-4' type="submit">
                Close
              </button>
            </div>
          </form>
          </div>
          : 
          <>
          </>
        }
    </div>
  )
}