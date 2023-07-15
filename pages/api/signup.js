import { ironOptions } from "@/utils/ironConfig";
import { createUser, connectMongo } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    await connectMongo()
    let { username, email, password } = req.body;
    console.log("Info: ", { username, email, password })
    let user = {}
    user.username = username
    user.email = email
    user.password = password
    let data = await createUser(user);
    if(data.success) {
        console.log("Created User: ", data.user)
        req.session.user = {user_id: data.user.user_id, username: data.user.username, email: data.user.username}
        await req.session.save()
        console.log("Session: ", req.session.user)
        res.send(data)
    } else {
        console.log("Error: ", data.error)
        res.send(data)
    }
}