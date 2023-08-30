import { ironOptions } from "@/utils/ironConfig";
import { loginUser, connectMongo, addToGptHistorySection, checkForUser, getGptHistory } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"
import { sendEmail } from "@/utils/mailing";
import { OpenaiBot, openAiBot } from "@/utils/gpt";

export const config = {
    runtime: "edge"
}
export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    //TODO: Refine chatGPT messags with specific system message, personality message, demographisc message, and standard messages
    //TODO: Add separate tabs like with ChatGPT
    try {
        await connectMongo()
        
        let content = []
    
        console.log(req.body)
        let { query, sectionName, gptHistory } = req.body
        console.log("Hello?")
        console.log(gptHistory)
        console.log(query)    
        // let user = await checkForUser(req.session.user.username)
    
        // let pastQuestions = await getGptHistory(user._id)
        // if(pastQuestions) {
        //     let sectionContent = pastQuestions.sections[0].content
        //     sectionContent = sectionContent.map(s => {return {role: s.role, content: s.content}})
        //     console.log("Section Content: ", sectionContent)
        gptHistory = gptHistory.map(s => {return s.role != "system" ? {role: s.role, content: s.content} : null})
        let user = req.session.user
        // console.log("User: ", user)
        let hasAll = Number.isInteger(user.age) && user.country && user.region && Number.isInteger(user.incomeBracket) && Number.isInteger(user.raceEthnicity) && Number.isInteger(user.education) && Number.isInteger(user.pregnancyStatus)
        openAiBot.setMessages(gptHistory)
        if(hasAll) {
            console.log("has demographics")
            openAiBot.setDemographicMessage(user)
        }
        
        // }
        console.log("Sending")
        let response = await openAiBot.question(query)
        openAiBot.setMessages([...openAiBot.messages, {"role": "assistant", "content": response}])

        //We have user and assistant roles
        // let messagesToSave = openAiBot.messages.slice(0, 25)
        // console.log("Messages: ", messagesToSave) //obtains the 50 responses we'll be saving
        // // await addToGptHistorySection(user._id, 0, null, messagesToSave)
        // //Need to add some error handling
        return new Response({success: true, response}, completion.body, {
            headers: {
              "Access-Control-Allow-Origin": "*",
              "Content-Type": "text/event-stream;charset=utf-8",
              "Cache-Control": "no-cache, no-transform",
              "X-Accel-Buffering": "no",
            },
          })
    } catch (error) {
        console.log("Error: ", error)
        return res.json({success: false})
    }
}