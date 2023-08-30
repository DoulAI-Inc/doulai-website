import { Configuration, OpenAIApi, ResponseTypes } from "openai-edge"
import { ages, educationLevels, getCountry, incomeBrackets, raceEthnicities, trimesters } from "./standards";

const configuration = new Configuration({
    apiKey: process.env.OPEN_AI_KEY
})

const openai = new OpenAIApi(configuration)

export class OpenaiBot {
    
    constructor() {
        const configuration = new Configuration({
            apiKey: process.env.OPEN_AI_KEY
        })

        this.openai = new OpenAIApi(configuration)
        this.messages = []
        this.systemMessage = {"role": "system", "content": `You are a intelligent assistant who is extremely experienced in the 
        pregnancy / maternal field. You are able to accurately answer any questions given to you, and can correctly use 
        pregnancy trimester and calendar data given to you to give users (mothers) context-aware replies. Also, 
        you can speak in multiple languages if necessary. You are also able to give accurate pregnancy health-related 
        to-do lists if a user (mother) asks. You are named DoulAi.`}
    }

    setMessages(messages) {
        this.messages = messages
        // console.log("Bot Messages: ", this.messages)
    }

    addToSystemMessageContent(message) {
        this.systemMessage.content += message
    }
    
    setDemographicMessage(user) {
        console.log("User Passed: ", user)
        let content = ` Your user is with the age range of ${ages[user.age]} years old. They live in ${user.region}, ${getCountry(user.country)}.`
        switch(user.education) {
            case 0:
                content += " They have no education."
                break;
            case 7:
                content += " They say their education status is " + user.personalEducationDefinition + "."
                break;
            default:
                content += ` They have a ${educationLevels[user.education]}.`
        }
        content += ` They are ${user.raceEthnicity != 5 ? raceEthnicities[user.raceEthnicity] : user.personalRaceDefintion}.`
        content += ` They're yearly income is ${incomeBrackets[user.incomeBracket]}.`
        if(user.pregnancyStatus == 0 ) {
            content += ` They are pregnant and ${user.daysIntoTrimester} days into their ${trimesters[user.trimester]}.`
        }
        //We have age, country, region, education, daysIntoTrimester, trimester, pregnancyStatus, education, income, educationDef, race, raceDef
        console.log("Demographic Data: ", content)
        this.addToSystemMessageContent(content)
    }
    
    async question(query) {
        let chat
        if (query) {
            this.setMessages([this.systemMessage, ...this.messages])
            this.messages.push({"role": "user", "content": query})
            return await openai.createChatCompletion({
                model: "gpt-3.5-turbo", messages: this.messages,
                stream: true
            })
        }
        // console.log("Chat: ", chat.data.choices)
        // let reply = chat.data.choices[0].message.content
        // this.messages.push({"role": "assistant", "content": reply})
    }
}

export const openAiBot = new OpenaiBot()