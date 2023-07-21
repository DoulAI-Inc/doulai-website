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
import { useSearchParams } from 'next/navigation'


export const getServerSideProps = withIronSessionSsr(async function ({
  req,
  res,
}) {
  await connectMongo();
  console.log("Request Query: ", req.query)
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
  const searchParams = useSearchParams()

  const [age, setAge] = useState(null);
  const [country, setCountry] = useState(null);
  const [region, setRegion] = useState("");
  const [incomeBracket, setIncomeBracket] = useState(null);
  const [raceEthnicity, setRaceEthnicity] = useState(null);
  const [personalRaceDefiniton, setPersonalRaceDefiniton] = useState("")
  const [education, setEducation] = useState(null)
  const [personalEducationDefinition, setPersonalEducationDefinition] = useState("")
  const [pregnancyStatus, setPregnancyStatus] = useState(null)
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [reasonKicked, setReasonKicked] = useState(searchParams.get("reasonKicked"))


  console.log("User: ", user);

  useEffect(() => {
    let reloadStatus = searchParams.get("reload")
  
    if(reloadStatus) {
      router.push("/")
    }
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

  const handleFormSubmit = async () => {
    if(education != 7) {
      setPersonalEducationDefinition("")
    }
    if(raceEthnicity != 5) {
      setPersonalRaceDefiniton("")
    }
    let data = await fetch("/api/demographics/update", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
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

  console.log("User: ", user)
  let hasDemographics = false
  if(user) hasDemographics = Number.isInteger(user.age) && user.country && user.region && Number.isInteger(user.incomeBracket) && Number.isInteger(user.raceEthnicity) && Number.isInteger(user.education) && Number.isInteger(user.pregnancyStatus)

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
        </>
      ) : (<>
        <div
          className={`mt-8 w-5/12 bg-lightGreen mb-10 mx-auto px-10 py-6 text-center rounded font-playfair`}
        >
          <div className="text-2xl mx-auto font-extrabold">
            Quick Questionnaire:
          </div>
          <form onSubmit={(e) => {
            e.preventDefault()
            handleFormSubmit()
          }} className="text-center w-full flex flex-col items-center overflow-y-auto">
            {!user ? <>
          <label htmlFor="" className="text-lg">Username:</label>
          <input required onChange={e => setUsername(e.target.value)} value={username} type="text" className='border-b-2 border-primaryPink bg-inherit outline-none w-1/3' />
          <label htmlFor="" className="text-lg">Email:</label>
          <input required onChange={e => setEmail(e.target.value)} value={email} type="text" className='border-b-2 border-primaryPink bg-inherit outline-none w-1/3' />
          <label htmlFor="" className="text-lg">Password:</label>
          <input required onChange={e => setPassword(e.target.value)} value={password} type="password" className='border-b-2 border-primaryPink bg-inherit outline-none w-1/3' />
            </>: <></>}
          <p className="text-xl font-bold mt-8">
            Demographics:
          </p>
            <div className="flex">
              <label htmlFor="" className="text-xl text-primaryPink ">
                Age:
              </label>
              <select required
                className="ml-2 outline-none text-lg bg-transparent border-b-2 text-slate-300 border-primaryPink"
                onChange={(e) => setAge(e.target.value)}
                value={age}
                name=""
                id=""
              >
                <option selected disabled value>Select Age...</option>
                {ages.map((age, i) => (
                  <option key={`age${i}`} value={i}>
                    {age}
                  </option>
                ))}
              </select>
            </div>

            <label htmlFor="" className="text-xl mt-4 text-primaryPink ">
              Country of Residence:
            </label>
            <select required
              className="w-1/3 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
              onChange={(e) => setCountry(e.target.value)}
              value={country}
              name=""
              id=""
            >
              {countries.map((c, i) => (
                <option key={`country${i}`} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>

            <label htmlFor="" className="text-xl mt-4 text-primaryPink  ">
              Region/State:
            </label>
            <input
              required
              className="ml-2 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
              onChange={(e) => setRegion(e.target.value)}
              value={region}
              type="text"
              name=""
              placeholder="New York, Ontario..."
              id=""
            />

            <label htmlFor="" className="text-xl mt-4 text-primaryPink  ">
              Race/Ethnicity:
            </label>
            <select required
              className="w-1/3 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
              onChange={(e) => setRaceEthnicity(e.target.value)}
              value={raceEthnicity}
              name=""
              id=""
            >
              {raceEthnicities.map((identifier, i) => (
                <option key={`identity${i}`} value={i}>
                  {identifier}
                </option>
              ))}
            </select>

            {raceEthnicity == 5 ? 
            <>
              <label htmlFor="" className="text-xl mt-2 text-primaryPink  ">
                Race/Ethnicity Definition:
              </label>
              <input
                className="ml-2 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                onChange={(e) => setPersonalRaceDefiniton(e.target.value)}
                value={personalRaceDefiniton}
                type="text"
                name=""
                placeholder="How do you identify?"
                id=""
              />
            </> : <></>}

            <label htmlFor="" className="text-xl mt-4 text-primaryPink  ">
              Income Bracket:
            </label>
            <select
              className="w-1/3 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
              onChange={(e) => setIncomeBracket(e.target.value)}
              value={incomeBracket}
              name=""
              id=""
            >
              {incomeBrackets.map((bracket, i) => (
                <option key={`bracket${i}`} value={i}>
                  {bracket}
                </option>
              ))}
            </select>

            <label htmlFor="" className="text-xl mt-4 text-primaryPink  ">
              Education:
            </label>
            <select required
              className="w-1/3 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
              onChange={(e) => setEducation(e.target.value)}
              value={education}
              name=""
              id=""
            >
              {educationLevels.map((identifier, i) => (
                <option key={`education${i}`} value={i}>
                  {identifier}
                </option>
              ))}
            </select>

            {education == 7 ? 
            <>
              <label htmlFor="" className="text-xl mt-2 text-primaryPink  ">
                Education Definition:
              </label>
              <input
                className="ml-2 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                onChange={(e) => setPersonalEducationDefinition(e.target.value)}
                value={personalEducationDefinition}
                type="text"
                name=""
                placeholder="Your level of education.."
                id=""
              />
            </> : <></>}

            <label htmlFor="" className="text-xl mt-4 text-primaryPink ">
              Pregnancy Status:
            </label>
            <select required
              className="w-1/3 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
              onChange={(e) => setPregnancyStatus(e.target.value)}
              value={pregnancyStatus}
              name=""
              id=""
            >
              {pregnancyStatuses.map((stat, i) => (
                <option key={`stat${i}`} value={i}>
                  {stat}
                </option>
              ))}
            </select>
            <button type="submit" className={`px-4 py-2 text-white bg-primaryPink hover:bg-pink-400 transtion duration-300 ease-in-out rounded mt-2`}>
                  Submit
            </button>
            {/* <button onClick={handleSubmit} className={`px-4 py-2 text-white bg-primaryPink hover:bg-pink-400 transtion duration-300 ease-in-out rounded mt-2`}>
                  Submit
              </button> */}
          </form>
        </div>
      </>
      )}
      {
        user ? (hasDemographics ? <></> :
          <div
            className={`mt-8 w-5/12 bg-lightGreen mb-10 mx-auto px-10 py-6 text-center rounded font-playfair`}
          >
            <div className="text-2xl mx-auto font-extrabold">
              Quick Questionnaire:
            </div>
            <form onSubmit={(e) => {
              e.preventDefault()
              handleFormSubmit()
            }} className="text-center w-full flex flex-col items-center overflow-y-auto">
              <div className="flex">
                <label htmlFor="" className="text-xl text-primaryPink ">
                  Age:
                </label>
                <select
                  className="ml-2 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                  onChange={(e) => setAge(e.target.value)}
                  value={age}
                  name=""
                  id=""
                >
                  <option selected disabled></option>
                  {ages.map((age, i) => (
                    <option key={`age${i}`} value={i}>
                      {age}
                    </option>
                  ))}
                </select>
              </div>

              <label htmlFor="" className="text-xl mt-4 text-primaryPink ">
                Country of Residence:
              </label>
              <select
                className="w-1/3 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                onChange={(e) => setCountry(e.target.value)}
                value={country}
                name=""
                id=""
              >
                <option selected disabled></option>
                {countries.map((c, i) => (
                  <option key={`country${i}`} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>

              <label htmlFor="" className="text-xl mt-4 text-primaryPink  ">
                Region/State:
              </label>
              <input
                required
                className="ml-2 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                onChange={(e) => setRegion(e.target.value.replace("  ", " "))}
                value={region}
                type="text"
                name=""
                placeholder="New York, Ontario..."
                id=""
              />

              <label htmlFor="" className="text-xl mt-4 text-primaryPink  ">
                Race/Ethnicity:
              </label>
              <select
                className="w-1/3 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                onChange={(e) => setRaceEthnicity(e.target.value)}
                value={raceEthnicity}
                name=""
                id=""
              >
                {raceEthnicities.map((identifier, i) => (
                  <option key={`identity${i}`} value={i}>
                    {identifier}
                  </option>
                ))}
              </select>

              {raceEthnicity == 5 ? 
              <>
                <label htmlFor="" className="text-xl mt-2 text-primaryPink  ">
                  Race/Ethnicity Definition:
                </label>
                <input
                  className="ml-2 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                  onChange={(e) => setPersonalRaceDefiniton(e.target.value.replace("  ", " "))}
                  value={personalRaceDefiniton}
                  type="text"
                  name=""
                  placeholder="How do you identify?"
                  id=""
                />
              </> : <></>}

              <label htmlFor="" className="text-xl mt-4 text-primaryPink  ">
                Income Bracket:
              </label>
              <select
                className="w-1/3 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                onChange={(e) => setIncomeBracket(e.target.value)}
                value={incomeBracket}
                name=""
                id=""
              >
                {incomeBrackets.map((bracket, i) => (
                  <option key={`bracket${i}`} value={i}>
                    {bracket}
                  </option>
                ))}
              </select>

              <label htmlFor="" className="text-xl mt-4 text-primaryPink  ">
                Education:
              </label>
              <select
                className="w-1/3 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                onChange={(e) => setEducation(e.target.value)}
                value={education}
                name=""
                id=""
              >
                {educationLevels.map((identifier, i) => (
                  <option key={`education${i}`} value={i}>
                    {identifier}
                  </option>
                ))}
              </select>

              {education == 7 ? 
              <>
                <label htmlFor="" className="text-xl mt-2 text-primaryPink  ">
                  Education Definition:
                </label>
                <input
                  className="ml-2 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                  onChange={(e) => setPersonalEducationDefinition(e.target.value.replace("  ", " "))}
                  value={personalEducationDefinition}
                  type="text"
                  name=""
                  placeholder="Your level of education.."
                  id=""
                />
              </> : <></>}

              <label htmlFor="" className="text-xl mt-4 text-primaryPink ">
                Pregnancy Status:
              </label>
              <select
                className="w-1/3 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                onChange={(e) => setPregnancyStatus(e.target.value)}
                value={pregnancyStatus}
                name=""
                id=""
              >
                {pregnancyStatuses.map((stat, i) => (
                  <option key={`stat${i}`} value={i}>
                    {stat}
                  </option>
                ))}
              </select>
              <button type="submit" className={`px-4 py-2 text-white bg-primaryPink hover:bg-pink-400 transtion duration-300 ease-in-out rounded mt-2`}>
                    Submit
              </button>
              {/* <button onClick={handleSubmit} className={`px-4 py-2 text-white bg-primaryPink hover:bg-pink-400 transtion duration-300 ease-in-out rounded mt-2`}>
                    Submit
                </button> */}
            </form>
          </div>) : <></>
      }
    </div>
  );
}
