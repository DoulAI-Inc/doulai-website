import { ironOptions } from "@/utils/ironConfig";
import { loginUser, connectMongo, setAiSessions } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"
import { sendEmail } from "@/utils/mailing";

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    await connectMongo()

    let {sessions, user_id} = req.body

    let updated = await setAiSessions(user_id, sessions)
    console.log(`Setting Ai Sessions to ${sessions} sessions`)
    if(updated) return res.json({succes: true})
    return res.json({success: false})
}