import { ironOptions } from "@/utils/ironConfig";
import { loginUser, connectMongo, addToGptHistorySection, checkForUser, getGptHistory } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"
import { sendEmail } from "@/utils/mailing";
import { OpenaiBot, openAiBot } from "@/utils/gpt";

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    //TODO: Refine chatGPT messags with specific system message, personality message, demographisc message, and standard messages
    //TODO: Add separate tabs like with ChatGPT
    try {
        await connectMongo()
        
        console.log("Clearing")
        let response = await addToGptHistorySection(req.session.user._id, 0, null, [])
        // console.log(response.sections)
        //Need to add some error handling
        return res.json({success: true, response})
    } catch (error) {
        console.log("Error: ", error)
        return res.json({success: false, error})
    }
}