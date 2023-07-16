import { ironOptions } from "@/utils/ironConfig";
import { connectMongo, updateTodos } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    await connectMongo()
    let { user_id, todos } = req.body;
    console.log({ user_id, todos })
    let data = await updateTodos(user_id, todos)
    if(data.success) {
        console.log("All is well")
        return res.json({success: true})
    } else {
        return res.json({ success: false, error: data.error })
    }
}