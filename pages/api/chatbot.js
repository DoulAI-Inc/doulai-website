// import { connectMongo } from "@/utils/api"
import { openAiBot } from "@/utils/gpt";

export const config = {
    runtime: "edge"
}

export default async function handler(req, res) {
    //TODO: Refine chatGPT messags with specific system message, personality message, demographisc message, and standard messages
    //TODO: Add separate tabs like with ChatGPT
    console.log("Loading it in")
    try {
        let content = await req.json()
        // let content = req.body
        console.log(content)
        let { query, user, sectionName, gptHistory } = content
        console.log("History: ", gptHistory)
        console.log("Query: ", query)    
    
        // let pastQuestions = await getGptHistory(user._id)
        // if(pastQuestions) {
        //     let sectionContent = pastQuestions.sections[0].content
        //     sectionContent = sectionContent.map(s => {return {role: s.role, content: s.content}})
        //     console.log("Section Content: ", sectionContent)
        gptHistory = gptHistory.map(s => {return s.role != "system" ? {role: s.role, content: s.content} : null})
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
        
        return new Response(response.body, {
            headers: {
              "Access-Control-Allow-Origin": "*",
              "Content-Type": "text/event-stream;charset=utf-8",
              "Cache-Control": "no-cache, no-transform",
              "X-Accel-Buffering": "no",
            },
          })
    } catch (error) {
        console.log("Error: ", error)
        return new Response({success: false, error }, {
            headers: {
              "Access-Control-Allow-Origin": "*",
              "Content-Type": "text/event-stream;charset=utf-8",
              "Cache-Control": "no-cache, no-transform",
              "X-Accel-Buffering": "no",
            },
          })
    }
}