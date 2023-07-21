import { ironOptions } from "@/utils/ironConfig";
import { loginUser, connectMongo, updateUser, updateTodos, checkForUser } from "@/utils/api"
import { withIronSessionApiRoute } from "iron-session/next"
import { sendEmail } from "@/utils/mailing";
import { finished } from "nodemailer/lib/xoauth2";
import obtainSessionUser from "@/utils/obtainSessionUser";

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
    await connectMongo()
    if(!req.session.user) return res.json({success: false, error: "No user logged in"})
    let curr = await checkForUser(null, req.session.user._id)
    // console.log("MongoDB User: ", curr)

    //Affecting todos by checking what day it is
    let userDate = curr.currentDay
    if(!(userDate instanceof Date)) {
        console.log("No current day or no date stored")
        let newDate = (new Date())
        console.log("Date Created: ", newDate)
        let updated = await updateUser(curr.user_id, newDate, curr.verified)
        console.log("updated day: ", updated.currentDay)
        if(updated) curr = updated
    } else {
        console.log("Already has a current day")
    }
    userDate = curr.currentDay
    console.log("Current Day: " + curr.currentDay)
    console.log(`User Date: ${userDate}, Computer Date ${(new Date())}`)
    let sameDay = (new Date()).getDay() == (new Date(userDate)).getDay()
    if(!sameDay) {
        console.log("Different days")
        if(curr.todos) {
        let todos = curr.todos
        todos = todos.map((todo) => {
            return {item: todo.item, finished: false}
        })
        await updateTodos(curr.user_id, todos)
        }
    } else {
        console.log("Is the same day!")
    }

    //Resetting the session user
    // console.log("Curr: ", curr)
    req.session.user = obtainSessionUser(curr)
    await req.session.save()
    return res.json({success: true})
}