import { ironOptions } from "@/utils/ironConfig";
import { loginUser, connectMongo, updateUser, updateTodos } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"
import { sendEmail } from "@/utils/mailing";
import { finished } from "nodemailer/lib/xoauth2";

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    await connectMongo()
    if(!req.session.user) return res.json({success: false, error: "No user logged in"})
    let curr = req.session.user
    console.log("Session User from Updates: ", curr)
    console.log("Id: ", curr.id)
    let userDate = curr.currentDay
    if(!userDate || typeof userDate !== "string") {
        console.log("No current day")
        let newDate = (new Date()).toLocaleDateString()
        console.log("Date Created: ", newDate)
        let updated = await updateUser(req.session.user.id ?? req.session.user.user_id, newDate, false)
        console.log("updated: ", updated)
        if(updated) curr = updated
    } else {
        console.log("Already has a current day")
    }
    userDate = curr.currentDay
    console.log("Current Day: " + curr.currentDay)
    console.log(`User Date: ${userDate}, Computer Date ${(new Date()).toLocaleDateString()}`)
    // console.log(`User Day: ${(new Date(userDate)).getDay()}, Computer Date ${(new Date()).getDay()}`)
    let sameDay = (new Date()).getDay() == (new Date(userDate)).getDay()
    if(!sameDay) {
        if(curr.todos) {
        let todos = curr.todos
        todos = todos.map((todo) => {
            return {item: todo.item, finished: false}
        })
        await updateTodos(curr.user_id, todos)
        }
    }
    curr.salt = null
    curr.key = null
    console.log("Curr: ", curr)
    req.session.user = curr
    await req.session.save()
    return res.json({success: true})
}