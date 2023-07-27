import Navbar from "@/components/Navbar";
import { withIronSessionSsr } from "iron-session/next";
import { ironOptions } from "@/utils/ironConfig";
import { checkForUser, connectMongo, getGptHistory, getUserAiSessions, setAiSessions } from "@/utils/api";
import { useEffect, useState } from "react";
import {
  ages,
  countries,
  educationLevels,
  incomeBrackets,
  pregnancyStatuses,
  raceEthnicities,
} from "@/utils/demographics";
import { useRouter } from "next/router";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";

import Aos from "aos";
import 'aos/dist/aos.css';
import Spinner from "@/components/Spinner";



export const getServerSideProps = withIronSessionSsr(async function ({
  req,
  res,
}) {
  await connectMongo()

  // if(user) {
  //   delete user.key
  //   delete user.salt
  //   console.log("User: ", user)
  //   console.log("Key: " + user.keys)
  //   req.session.user = user
  //   await req.session.save()
  // }
  if(!req.session.user || req.session.user === undefined || !req.session.user.verified) {
    return {
      redirect: {
        destination: '/',
        permanent: true,
      },
    }
  } 
  
  let sessions = await getUserAiSessions(req.session.user.user_id)
  console.log("GPT Sessions: ", sessions)

  if(sessions > 0) {
    return { props: { issue: 0 }}  
  }

  sessions++

  console.log("GPT Sessions Now: ", sessions)

  await setAiSessions(req.session.user.user_id, sessions)

  await connectMongo();
  let user = await checkForUser(req.session.user.username);
  console.log("Session User in Chatbot: ", user)
  let gptHistory = await getGptHistory(user._id)

  // console.log("Session User: ", req.session.user);
  return { props: { sessions: sessions ?? 0, gptHistory: JSON.parse(JSON.stringify(gptHistory)), user: req.session.user ?? null } };
},
ironOptions);

export default function Page({ sessions, user, gptHistory, issue }) {
  const router = useRouter()

  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(false)
  const [queriesAndResponses, setQueriesAndResponses] = useState([])
  const [isOpen, setIsOpen] = useState(true)
  const [loadingPast, setLoadingPast] = useState(false)
  const [errorMessage, setErrorMessage] = useState()

  

  useEffect(()=>{
    let setRouterEvent = false
    console.log("Session Count: ", sessions)
    const leaveFunc = async (e) => {
      await fetch("/api/sessions/set", {
        method: "POST",
        headers: {
          "Content-Type" : "application/json"
        },
        body: JSON.stringify({
          user_id: user.user_id,
          sessions: sessions - 1
        })
      })
    }
    
    const leaveBrowserFunc = async (e) => {
      e.preventDefault()
      e.returnValue = ""
      await fetch("/api/sessions/set", {
        method: "POST",
        headers: {
          "Content-Type" : "application/json"
        },
        body: JSON.stringify({
          user_id: user.user_id,
          sessions: sessions - 1
        })
      })
      return
    }

    if(issue == 0) {
      setErrorMessage("You can only have the chatbot open in one window at a time")
      setTimeout(() => {
        router.push("/")
      }, 1500)
    } else {
      console.log("User: ", user)
      if(gptHistory) {
        setQueriesAndResponses([])
        setLoadingPast(true)
        setTimeout(()=>{
          console.log("History: ", gptHistory)
          let sectionContent = gptHistory.sections[0].content
          let reversed = []
          console.log("Section Content Length: " + sectionContent.length)
          for(let i = 0; i < sectionContent.length; i++) {
            reversed[i] = sectionContent[sectionContent.length - 1 - i]
          }
          console.log("History Section: ", reversed)
          setQueriesAndResponses(reversed)
          setLoadingPast(false)
        }, 2500)
      }
      
      window.onbeforeunload = leaveBrowserFunc
  
      router.events.on("routeChangeStart", leaveFunc)
      setRouterEvent = true
  
      Aos.init()
    }

    return () => {
      if(setRouterEvent) router.events.off('routeChangeStart', leaveFunc);
      window.removeEventListener("beforeunload", leaveBrowserFunc)
    }
  }, [])

  const submitQuery = async () => {
    let foundResult = false
    setQuery("")
    console.log("Query: ", query)
    let additions = []
    additions.unshift({content: query, role: "user"})
    setLoading(true)
    let timeout = setTimeout(() => {
      console.log(`Found: ${foundResult}`)
      if(!foundResult) {
        alert("Small error with chatbot, ask again or come back later")
        setLoading(false)
      }
    }, 60000 * 3)
    let data = await fetch('/api/chatbot', {
        method: "POST",
        headers: {
            "Content-Type" : "application/json"
        },
        body: JSON.stringify({
            query
        })
    }).then(res => {
      return res.json()
    })
    foundResult = data.success
    if(foundResult) {
      setLoading(false)
      let response = data.response
      additions.unshift({content: response, role: "assistant"})
      setQueriesAndResponses([...additions, ...queriesAndResponses])
    } else if(!foundResult) {
      clearTimeout(timeout)
      alert("Small error with chatbot, ask again or come back later")
      setLoading(false)
    }
  }

  console.log("User: ", user);

  return (
    <div>
    {
      errorMessage ?
      <div className="px-4 flex text-xl py-2 mt-36 font-semibold bg-white text-rose-300 w-min min-w-max mx-auto rounded">
        <div className="text-rose-200 mr-4 w-8 h-8 my-auto">
          <Spinner></Spinner>
        </div> {errorMessage}
      </div> : 
    <div>
      <Navbar user={user}></Navbar>
      <div className="text-center text-white mt-4">
        <div className="text-3xl font-sacramento">DoulAi</div>
        <div className="text-base font-semibold w-1/4 mx-auto text-teal-100">
          Your comprehensive guide to a healthy pregnancy
        </div>
        {
          queriesAndResponses.length > 0 ? 
          <div className="flex py-6 w-2/3 mt-4 flex-col-reverse h-[400px] masked-overflow overflow-y-auto px-2 space-y-8 mx-auto break-words">
            {/* Newest additions are first and we want them to appear at the bottom, hence the flex-col-reverse, */}
            {queriesAndResponses.map((obj, i) => (
              <>
                {
                  obj.role != "system" ?
                  <div key={`boxInstance${i}`} className="relative hover:-translate-y-2 transition ease-in-out duration-300">
                      {
                        obj.role == "assistant" ? 
                        <div className="absolute top-2 -left-2 z-10 flex">
                          <Image src="/femaleDoctor.jpg" width={40} height={40} className="w-10 h-10 rounded-full" alt="" />
                          <span className="my-auto ml-2 font-semibold bg-black/25 px-2 rounded">Dr. Folabi</span>
                        </div>
                        : <></>
                      }
                    <div key={`textbox${i}`} className={`p-6 mt-6 h-max max-h-max text-sm w-2/3 break-words rounded ${obj.role == "user" ? "text-start ml-auto bg-blue-400" : "text-start mr-auto bg-primaryPink"}`}>
                      {obj.content}
                    </div>
                  </div>
                  : 
                  <></>
                }
              </>
          ))}
          </div>
          : <></>
        }
        {
          loadingPast ? 
          <>
          <div className="my-24 flex flex-col space-y-10 w-min min-w-max mx-auto">
            <FontAwesomeIcon className={`animate-spin w-8 h-8 mx-auto text-lightTeal`} icon={faSpinner}></FontAwesomeIcon>
            <p className="text-3xl text-white animate-bounce font-sacramento text-center">Loading Past Messages...</p>
          </div>
          </>
          :
          <>
          {
            queriesAndResponses.length == 0 ? <>
            <p className="text-xl text-teal-100 my-24">
              Start your conversation now...
            </p>
            </>: <></>
          }
          </>
        }
        <div className="text-center py-2 w-full bg-blend-saturation">
          <div className="w-min min-w-max mx-auto mb-4">
            <p className="text-4xl font-sacramento text-white">
                Ask anything:
            </p>
            <form onSubmit={e => {
                if(!loading) {
                    e.preventDefault()
                    submitQuery()
                }
            }} action="" className="space-y-4">
                <input onChange={e=>setQuery(e.target.value)} value={query} type="text" className="w-3/4 px-2 py-1 text-white mx-auto appearance-none outline-none border-white bg-transparent border-b-2" />
                <button disabled={loading} type="submit" className="px-2 text-white flex justify-center disabled:bg-transparent w-1/2 mx-auto py-1 bg-rose-500/25 hover:bg-rose-500/50 transition duration-300 ease-in-out rounded">
                    <FontAwesomeIcon className={`${loading ? "animate-spin" : "hidden"} mr-2 w-3 h-3 my-auto`} icon={faSpinner}></FontAwesomeIcon>
                    {loading ? "Thinking..." : "Send"}
                </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    }
    </div>
  );
}
