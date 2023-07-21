import { ironOptions } from "@/utils/ironConfig";
import { checkForUser, connectMongo, findToken, updateUser } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"
import obtainSessionUser from "@/utils/obtainSessionUser";

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    await connectMongo()
    // console.log("Why you no work")
    let { id } = req.body
    console.log(`Id: ${id}`)
    let token = await findToken(id.toString())
    console.log("Token: ", token)
    let user = await checkForUser(null, token.user_id)
    console.log("Session User: ", req.session.user)
    // console.log("User found for Verification: ", user)
    if(user) {
        console.log("Verification User and Current User match")
        let updated = await updateUser(user.user_id, user.currentDay, true)
        console.log("Updated: ", updated)
        if(updated.verified) req.session.user.verified = true
        req.session.user = obtainSessionUser(updated)
        await req.session.save()
        return res.json({success: true})
        //This user actually exists
    }
    return res.json({success: false})
}