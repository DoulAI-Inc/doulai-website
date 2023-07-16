import Navbar from "@/components/Navbar";
import { withIronSessionSsr } from "iron-session/next";
import { ironOptions } from "@/utils/ironConfig";
import { checkForUser, connectMongo } from "@/utils/api";
import { useState } from "react";
import {
  ages,
  countries,
  educationLevels,
  incomeBrackets,
  pregnancyStatuses,
  raceEthnicities,
} from "@/utils/demographics";

export const getServerSideProps = withIronSessionSsr(async function ({
  req,
  res,
}) {
  await connectMongo();
  let user = null;
  if (req.session.user) {
    user = await checkForUser(req.session.user.username);
  }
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
  console.log("User: ", user);
  const [age, setAge] = useState(0);
  const [country, setCountry] = useState(countries[0]);
  const [region, setRegion] = useState("");
  const [incomeBracket, setIncomeBracket] = useState(incomeBrackets[0]);
  const [raceEthnicity, setRaceEthnicity] = useState(raceEthnicities[0]);
  const [personalRaceDefiniton, setPersonalRaceDefiniton] = useState("")
  const [education, setEducation] = useState(educationLevels[0])
  const [personalEducationDefinition, setPersonalEducationDefinition] = useState("")
  const [pregnancyStatus, setPregnancyStatus] = useState(pregnancyStatuses[0])

  const handleFormSubmit = async () => {

  }
  
  return (
    <div>
      <Navbar user={user}></Navbar>
      <div className="text-center text-white mt-16">
        <div className="text-7xl font-sacramento">DoulAi</div>
        <div className="text-xl w-1/4 mx-auto text-teal-100">
          Your comprehensive guide to a healthy pregnancy
        </div>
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
      ) : (
        <>
          <div
            className={`mt-8 w-5/12 bg-lightGreen mb-10 mx-auto px-10 py-6 text-center rounded font-playfair`}
          >
            <div className="text-2xl mx-auto font-extrabold">
              Quick Questionnaire:
            </div>
            <div className="text-center w-full flex flex-col items-center">
              <div className="flex">
                <label htmlFor="" className="text-xl text-primaryPink font-semibold ">
                  Age:
                </label>
                <select
                  className="ml-2 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                  onChange={(e) => setAge(e.target.value)}
                  value={age}
                  name=""
                  id=""
                >
                  {ages.map((age, i) => (
                    <option key={`age${i}`} value={i}>
                      {age}
                    </option>
                  ))}
                </select>
              </div>

              <label htmlFor="" className="text-xl mt-4 text-primaryPink font-semibold ">
                Country of Residence:
              </label>
              <select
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

              <label htmlFor="" className="text-xl mt-4 text-primaryPink font-semibold ">
                Region/State:
              </label>
              <input
                className="ml-2 outline-none text-lg bg-transparent border-b-2 border-primaryPink"
                onChange={(e) => setRegion(e.target.value)}
                value={region}
                type="text"
                name=""
                placeholder="New York, Ontario..."
                id=""
              />

              <label htmlFor="" className="text-xl mt-4 text-primaryPink font-semibold ">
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
                <label htmlFor="" className="text-xl mt-2 text-primaryPink font-semibold ">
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

              <label htmlFor="" className="text-xl mt-4 text-primaryPink font-semibold ">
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

              <label htmlFor="" className="text-xl mt-4 text-primaryPink font-semibold ">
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
                <label htmlFor="" className="text-xl mt-2 text-primaryPink font-semibold ">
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

              <label htmlFor="" className="text-xl mt-4 text-primaryPink font-semibold">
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
              <button onClick={handleFormSubmit} className={`px-4 py-2 text-white bg-primaryPink hover:bg-pink-400 transtion duration-300 ease-in-out rounded mt-2`}>
                    Submit
              </button>
              {/* <button onClick={handleSubmit} className={`px-4 py-2 text-white bg-primaryPink hover:bg-pink-400 transtion duration-300 ease-in-out rounded mt-2`}>
                    Submit
                </button> */}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
