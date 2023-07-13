import { ironOptions } from "@/utils/ironConfig";
import { loginUser } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"
import connectMongo from "@/utils/api";

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    console.log("Logging in")
    await connectMongo()
    console.log("Hi")
    let { usernameOrEmail, password } = req.body;
    let data = await loginUser(usernameOrEmail, password);
    if(!usernameOrEmail || !password) {
        console.log("Error: Don't have all fields")
        return res.json({success: false, error: "Didn't get all required fields"})
    }
    if(data.success) {
        console.log("Logged In User: ", data.user)
        console.log("Logged in!")
        req.session.user = {user_id: data.user.user_id, username: data.user.username, email: data.user.email}
        console.log("Logged In Session User: ", req.session.user)
        await req.session.save()
        res.send(data)
    } else {
        console.log("Error: ", data.error)
        res.send(data)
    }
}