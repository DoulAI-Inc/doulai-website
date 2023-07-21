// import { useRouter } from "next/router";
import { withIronSessionSsr } from "iron-session/next";
import { ironOptions } from "@/utils/ironConfig";
import { checkForUser, connectMongo, deleteTokenFor, findToken, updateUser } from "@/utils/api";
import obtainSessionUser from "@/utils/obtainSessionUser";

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
    const urlParts = req.url.split("/")
    console.log(urlParts)
    const id = urlParts[2]
    console.log(`Id: ${id}`)
    let token = await findToken(id)
    console.log("Token: ", token)
    let user = await checkForUser(null, token.user_id)
    console.log("Session User: ", req.session.user)
    // console.log("User found for Verification: ", user)
    if(user) {
        console.log("Verification User and Current User match")
        let updated = await updateUser(user.user_id, user.currentDay, true)
        console.log("Updated: ", updated)
        if(updated.verified) req.session.user.verified = true
        await deleteTokenFor(user.user_id)
        req.session.user = obtainSessionUser(updated)
        await req.session.save()
        //This user actually exists
    }

    return { redirect: {
        destination: "/?reload=true",
        permanent: true,
    } };
  },
  ironOptions);
  
  export default function Page() {
    // const router = useRouter()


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
        hi
        </>
    )
}