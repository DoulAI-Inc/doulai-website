import { ironOptions } from "@/utils/ironConfig";
import { createUser } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    let { username, email, password } = req.body;
    let data = await createUser(username, email, password);
    if(data.success) {
        console.log("User: ", data.user)
        req.session.user = {user_id: data.user.user_id, username: data.user.username, email: data.user.username}
        res.json(data)
    } else {
        console.log("Error: ", data.error)
        res.json(data)
    }
}