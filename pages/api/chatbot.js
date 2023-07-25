import { ironOptions } from "@/utils/ironConfig";
import { loginUser, connectMongo, addToGptHistorySection, checkForUser } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"
import { sendEmail } from "@/utils/mailing";
import { OpenaiBot, openAiBot } from "@/utils/gpt";

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    //TODO: Add messsage history unique to user
    //TODO: Add separate tabs like with ChatGPT
    await connectMongo()
    
    let content = []

    console.log(req.body)
    let { query, sectionName } = req.body
    console.log(query)
    let response = await openAiBot.question(query)

    //We have user and assistant roles
    let user = await checkForUser(req.session.user.username)
    let messagesToSave = openAiBot.messages.slice(0, 50)
    console.log("Messages: ", messagesToSave) //obtains the 50 responses we'll be saving
    addToGptHistorySection(user._id, 0, null, messagesToSave)
    //Need to add some error handling
    return res.json({success: true, response})
}