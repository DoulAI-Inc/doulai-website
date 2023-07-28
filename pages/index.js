import Navbar from "@/components/Navbar";
import { withIronSessionSsr } from "iron-session/next";
import { ironOptions } from "@/utils/ironConfig";
import { checkForUser, connectMongo } from "@/utils/api";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { redirect, useSearchParams } from 'next/navigation'
import DemographicsForm from "@/components/DemographicsForm";
import obtainSessionUser from "@/utils/obtainSessionUser";


export const getServerSideProps = withIronSessionSsr(async function ({
  req,
  res,
}) {
  await connectMongo();
  if(req.session.user) {
    const user = await checkForUser(req.session.user.username)
    console.log("User from MongoDb at index: ", user)
    // if(user) {
    //   delete user.key
    //   delete user.salt
    //   console.log("User: ", user)
    //   console.log("Key: " + user.keys)
    //   req.session.user = user
    //   await req.session.save()
    // }
    if(user) {
      req.session.user = obtainSessionUser(user)
      await req.session.save()
    }
  }
  console.log("Session User: ", req.session.user);
  return { props: { user: req.session.user ? JSON.parse(JSON.stringify(req.session.user)) : null } };
},
ironOptions);

export default function Page({ user }) {
  useEffect(()=> {
    console.log("User: ", user)
    console.log("What up dawg")
  }, [])

  const router = useRouter()
  const searchParams = useSearchParams()

  const [errorMessage, setErrorMessage] = useState(searchParams.get("message"))
  const [showDemographics, setShowDemographics] = useState(false)
  const timeoutRef = useRef()


  // console.log("User: ", user);

  useEffect(() => {

    timeoutRef.current = setTimeout(()=>{
      setErrorMessage(null)
      router.push("/")
    }, 2000)
    return () => clearTimeout(timeoutRef.current)
  }, [])

  const verifyEmail = async (email) => {
    console.log("Verifying Email: " + email)
    console.log("Id sent: " + user._id)
    let data = await fetch("/api/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userObjectId: user._id,
        email: user.email
      })
    }).then(res => res.json())
    console.log("Verification Date: ", data)
    if(data.success) {
      alert(`Just sent verification email to ${email}`)
      return
    } else {
      alert("Something went wrong...")
      return
    }
  }

  const handleFormSubmit = async ({age, country, region, incomeBracket, raceEthnicity, personalRaceDefiniton, education, personalEducationDefinition, pregnancyStatus, email, username, password, trimester, daysIntoTrimester}) => {
    console.log({
      trimester,
      daysIntoTrimester,
      username,
      password: password.replace(" ", ""),
      email,
      age,
      country,
      region: region.trim(),
      incomeBracket,
      raceEthnicity,
      personalRaceDefiniton: personalRaceDefiniton.trim(),
      education,
      personalEducationDefinition: personalEducationDefinition.trim(),
      pregnancyStatus
    })
    let data = await fetch("/api/demographics/update", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        trimester,
        daysIntoTrimester,
        username,
        password,
        email,
        age,
        country,
        region: region.trim(),
        incomeBracket,
        raceEthnicity,
        personalRaceDefiniton: personalRaceDefiniton.trim(),
        education,
        personalEducationDefinition: personalEducationDefinition.trim(),
        pregnancyStatus
      })
    }).then(res => res.json())
    if(data.success) {
      alert("Successfully updated demographics")
      router.push("/")
      return
    } else {
      alert("Failed to update demographics")
    }
    return false
  }

  let hasAllDemographics = false
  if(user && typeof user !== 'undefined') {
    hasAllDemographics = Number.isInteger(user.age) && user.country && user.region && Number.isInteger(user.incomeBracket) && Number.isInteger(user.raceEthnicity) && Number.isInteger(user.education) && Number.isInteger(user.pregnancyStatus)
    if(user.pregnancyStatus == 1 || user.pregnancyStatus == 2) {
      hasAllDemographics = Number.isInteger(user.trimester) && Number.isInteger(user.daysIntoTrimester)
    }
  }

  return (
    <div>
      <Navbar user={user}></Navbar>
      <div className="text-center text-white mt-16">
        <div className="text-7xl font-sacramento">DoulAi</div>
        <div className="text-xl font-semibold w-1/4 mx-auto text-teal-100">
          Your comprehensive guide to a healthy pregnancy
        </div>
        {
          user ?
          (!user.verified ?        
          <div className="py-2 bg-lightGreen rounded px-4 mt-4 w-min min-w-max mx-auto">
            <div className="text-primaryGreen font-semibold">{`You're email is unverified`}</div>
            <button className="bg-primaryGreen mt-2 hover:bg-teal-400 duration-300 transiton ease-in-out px-2 py-1 rounded" onClick={()=>verifyEmail(user.email)}>
              Click Here to Verify
            </button>
          </div>
          : <></>) : null
        }
      </div>
      {user ? (
        <>
          <div
            className={`text-4xl font-bold mx-auto text-white text-center mt-8`}
          >
            <span className="text-3xl font-semibold text-teal-100">Hey</span>{" "}
            {user.username}
          </div>
            <div className={`text-xl font-bold mx-auto text-white mt-2 text-center`}>
              <span className="text-teal-100 font-semibold">Email: </span>{user.email}
            </div>
          {
            !user.verifiedPayment ? 
            <div className="px-2 py-2 w-1/4 rounded mx-auto bg-lightGreen my-4">
              <p className="text-black text-center font-playfair text-2xl py-4 font-bold">
                Buy DoulAi Today
              </p>
            </div> :
            <></>
          }
          {
            showDemographics ? 
            <>
              {!hasAllDemographics ? <DemographicsForm handleFormSubmit={handleFormSubmit} user={user} includeSignup={false}/>
              : <></>}
            </>
            : 
            <>
            {
              !hasAllDemographics ? 
              <div onClick={() => setShowDemographics(true)} className="px-2 py-1 bg-lightGreen my-4 font-playfair w-min min-w-max mx-auto rounded text-black hover:scale-105 duration-300 ease-in-out transition cursor-pointer">
                Ready to begin your questionnaire?
              </div>
              : <></>
            }
            </>
          }
        </>
      ) : (
      <>
      {
        showDemographics ?     
         <DemographicsForm handleFormSubmit={handleFormSubmit} includeSignup={true} user={null}/>
        : 
        <div onClick={() => setShowDemographics(true)} className="px-2 py-1 bg-lightGreen my-4 font-playfair w-min min-w-max mx-auto rounded text-black hover:scale-105 duration-300 ease-in-out transition cursor-pointer">
          Ready to begin your questionnaire?
        </div>
      }
      </>
      )}
    </div>
  );
}
