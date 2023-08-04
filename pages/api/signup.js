import { ironOptions } from "@/utils/ironConfig";
import { createUser, connectMongo, makeTokenFor } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"
import { sendEmail } from "@/utils/mailing";

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    await connectMongo()
    let { username, email, password } = req.body;
    // console.log("Info: ", { username, email, password })
    let user = {}
    user.username = username
    user.email = email
    user.password = password
    // user.password = password
    let data = await createUser(user);
    //Will become its own verification route

    if(data.success) {
        // console.log("Created User: ", data.user)

        let verification = await makeTokenFor( data.user._id )
        
        if(verification.success) {
            let token = verification.token
            console.log(`Token: `, token)
            await sendEmail(email, "Confirm your Email with Doul Ai", `
            <h1><strong>Confirm your email with DoulAi</strong></h1>
            <p>Your link is <a href="${process.env.LISTED_URL}/verify/${token.token}">${process.env.LISTED_URL}/verify/${token.token}</a>, this will be valid for an hour</p>
            <p>*Note that other links will be invalid</p>
            `)
        }

        data.user.key = null
        data.user.salt = null
        req.session.user = data.user
        await req.session.save()
        // console.log("Session: ", req.session.user)
        res.send(data)
    } else {
        console.log("Error: ", data.error)
        res.send(data)
    }
}