// import { useRouter } from "next/router";
import { withIronSessionSsr } from "iron-session/next";
import { ironOptions } from "@/utils/ironConfig";
import { checkForUser, connectMongo, deleteTokenFor, findToken, updateUser } from "@/utils/api";
import obtainSessionUser from "@/utils/obtainSessionUser";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

// export const getServerSideProps = withIronSessionSsr(async function ({
//     req,
//     res,
//   }) {
//     const urlParts = req.url.split("/")
//     console.log(urlParts)
//     const id = urlParts[2]

//     return { props: {id: id}};
//   },
//   ironOptions);
  
  export default function Page() {
    const router = useRouter()

    useEffect(()=>{
      async function verify() {
        console.log("Id: ", router.query.id)
        let data = await fetch("/api/verify/" + router.query.id).then(res => res.json())
        console.log("Date: ",)
        if(data.success) {
          router.push("/?reload=true")
        } else {
          alert("Sorry this may be a wrong or expired code")
          router.push("/")
        }
      }
      verify()
    }, [])

    // await verify(router.query.id)

    // const verify = async(id) => {
    //     let data = await fetch("/api/verify", {
    //         method: "POST",
    //         headers: {
    //             "Content-Type":"application/json"
    //         },
    //         body: JSON.stringify({
    //             id
    //         })
    //     })
    //     if(data.success) {
    //         router.push("/")
    //     } else {
    //         if(typeof window !== "undefined") {
    //             alert("Sorry we weren't able to verify your account, either your verification link expired or this is the wrong one")
    //         }
    //         router.push("/")
    //     }
    // }
    

    return (
        <>
          <div className="mt-16 flex flex-col space-y-10 w-min min-w-max mx-auto">
            <FontAwesomeIcon className={`animate-spin w-20 h-20 mx-auto text-lightTeal`} icon={faSpinner}></FontAwesomeIcon>
            <p className="text-7xl text-white animate-bounce font-sacramento text-center">Verifying...</p>
          </div>
        </>
    )
}