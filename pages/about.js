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
import Image from "next/image";
import Aos from "aos";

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
  console.log("User: ", user);
  const router = useRouter()

  const [age, setAge] = useState(0);
  const [country, setCountry] = useState(0);
  const [region, setRegion] = useState("");
  const [incomeBracket, setIncomeBracket] = useState(0);
  const [raceEthnicity, setRaceEthnicity] = useState(0);
  const [personalRaceDefiniton, setPersonalRaceDefiniton] = useState("")
  const [education, setEducation] = useState(0)
  const [personalEducationDefinition, setPersonalEducationDefinition] = useState("")
  const [pregnancyStatus, setPregnancyStatus] = useState(0)
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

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
        region,
        incomeBracket,
        raceEthnicity,
        personalRaceDefiniton,
        education,
        personalEducationDefinition,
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

  useEffect(()=>{
    Aos.init()
  }, [])
  console.log("User: ", user)
  
  return (
    <div>
      <Navbar user={user}></Navbar>
      <div className="text-center text-white mt-16">
        <div className="text-7xl font-sacramento">DoulAi</div>
        <div className="text-xl w-1/4 mx-auto text-teal-100">
          Your comprehensive guide to a healthy pregnancy
        </div>
        {/* <Image src="/doulairemovedbg.png" width={639} height={390} className="h-60 w-auto mx-auto" alt=""/> */}
        <div data-aos-duration="3000" data-aos="fade-down" className="mt-16 w-1/2 text-center mx-auto text-4xl font-extrabold font-playfair">
          We are a team of passionate students who wish to revolutionize maternal care by utilizing innovative technology
        </div>
      </div>
    </div>
  );
}
