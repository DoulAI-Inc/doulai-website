import { ironOptions } from "@/utils/ironConfig";
import { createUser } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"
import connectMongo from "@/utils/api";

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    await connectMongo()
    let { username, email, password } = req.body;
    console.log("Info: ", { username, email, password })
    let data = await createUser(username, email, password);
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