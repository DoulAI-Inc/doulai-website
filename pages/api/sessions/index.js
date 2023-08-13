import { ironOptions } from "@/utils/ironConfig";
import { loginUser, connectMongo, getUserAiSession, setAiSession } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"
import { sendEmail } from "@/utils/mailing";

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    await connectMongo()

    if(req.method == "GET") {
        let user_id = req.session.user.user_id
    
        let openSession = await getUserAiSession(user_id) 
    
        return res.json({success: true, openSession})
    } else if(req.method == "POST") {
        let {status, gptHistory} = req.body

        console.log("Updating......, status is ", status)
    
        let updated = await setAiSession(req.session.user.user_id, status)
        console.log(`Updated`, updated)
        if(updated) return res.json({success: true})
        return res.json({success: false})
    }
}