import Navbar from "@/components/Navbar";
import { withIronSessionSsr } from "iron-session/next";
import { ironOptions } from "@/utils/ironConfig";
import { checkForUser, connectMongo } from "@/utils/api";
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


export const getServerSideProps = withIronSessionSsr(async function ({
  req,
  res,
}) {
  await connectMongo();
  let user = null;
  // if(user) {
  //   delete user.key
  //   delete user.salt
  //   console.log("User: ", user)
  //   console.log("Key: " + user.keys)
  //   req.session.user = user
  //   await req.session.save()
  // }
  console.log("Session User: ", req.session.user);
  return { props: { user: req.session.user ?? null } };
},
ironOptions);

export default function Page({ user }) {
  const router = useRouter()

  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(false)
  const [queriesAndResponses, setQueriesAndResponses] = useState([])

  const submitQuery = async () => {
    setQuery("")
    console.log("Query: ", query)
    let additions = []
    additions.unshift({text: query, type: "question"})
    setLoading(true)
    let data = await fetch('/api/chatbot', {
        method: "POST",
        headers: {
            "Content-Type" : "application/josn"
        },
        body: JSON.stringify({
            query
        })
    }).then(res => res.json())
    setLoading(false)
    let response = data.response
    additions.unshift({text: response, type: "response"})
    setQueriesAndResponses([...additions, ...queriesAndResponses])
  }

  console.log("User: ", user);

  return (
    <div>
      <Navbar user={user}></Navbar>
      <div className="text-center text-white mt-4">
        <div className="text-3xl font-sacramento">DoulAi</div>
        <div className="text-base font-semibold w-1/4 mx-auto text-teal-100">
          Your comprehensive guide to a healthy pregnancy
        </div>
        <div className="mt-8 w-1/4 mx-auto text-center rounded px-4 py-2 flex flex-col justify-center space-y-2">
            <p className="text-4xl font-sacramento text-white">
                Ask anything
            </p>
            <form onSubmit={e => {
                if(!loading) {
                    e.preventDefault()
                    submitQuery()
                }
            }} action="" className="space-y-2">
                <input onChange={e=>setQuery(e.target.value)} value={query} type="text" className="w-3/4 text-white mx-auto appearance-none outline-none border-white bg-transparent border-b-2" />
                <button disabled={loading} type="submit" className="px-2 flex justify-center disabled:bg-transparent w-1/2 mx-auto py-1 bg-slate-500/25 hover:bg-slate-700/25 transition duration-300 ease-in-out rounded">
                    <FontAwesomeIcon className={`${loading ? "animate-spin" : "hidden"} mr-2 w-3 h-3 my-auto`} icon={faSpinner}></FontAwesomeIcon>
                    {loading ? "Thinking..." : "Send"}
                </button>
            </form>
        </div>
        <div className="flex flex-col mt-4 w-2/3 space-y-4 mx-auto break-words mb-14">
          {queriesAndResponses.map((obj, i) => (
            <div key={`textbox${i}`} className={`px-4 mt-2 hover:scale-105 transition text-base ease-in-out duration-300 h-1/6 w-2/3 break-words py-4 rounded ${obj.type == "question" ? "text-start mr-auto bg-[#689491]" : "text-start ml-auto bg-[#799187]"}`}>
              {obj.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
