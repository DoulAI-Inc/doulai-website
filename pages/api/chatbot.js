import { ironOptions } from "@/utils/ironConfig";
import { loginUser, connectMongo } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"
import { sendEmail } from "@/utils/mailing";
import { OpenaiBot } from "@/utils/gpt";

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    //TODO: Add messsage history unique to user
    //TODO: Add separate tabs like with ChatGPT
    let query = req.body
    let openai = new OpenaiBot()
    let response = await openai.question(query)
    //Need to add some error handling
    return res.json({success: true, response})
}