import { ironOptions } from "@/utils/ironConfig";
import { loginUser, connectMongo } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    console.log("Logging in")
    await connectMongo()
    console.log("Hi")
    let { id } = req.query;
    let data = await loginUser(usernameOrEmail, password);
    if(!id) {
        return res.json({success: false, error: "Didn't get any id"})
    }
    if(data.success) {
        console.log("Logged In User: ", data.user)
        console.log("Logged in!")
        data.user.key = null
        data.user.salt = null
        req.session.user = data.user
        console.log("Logged In Session User: ", req.session.user)
        await req.session.save()
        res.send(data)
    } else {
        console.log("Error: ", data.error)
        res.send(data)
    }
}