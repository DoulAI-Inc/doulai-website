import { changeSubscriptionTo, connectMongo } from "@/utils/api";
import { ironOptions } from "@/utils/ironConfig";
import { subscriptions } from "@/utils/standards";
import { withIronSessionApiRoute } from "iron-session/next"
export default withIronSessionApiRoute(handler, ironOptions)

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

async function handler(req, res) {
    await connectMongo()
    try {
        let {success, code} = req.query
        if(success == "true") {
            console.log("Works!")
        } else {
            console.log("Failed :(")
            return res.redirect("/profile/?message=Unable to process payment, please try again later&success=false")
        }
        let match = req.session.paymentCode == parseInt(code)
        if(!match || !code) {
            router.redirect("/profile/?message=Unable to process payment, please try again later&success=false")
        }
        let sub = req.session.payingFor
        let newUser = await changeSubscriptionTo(req.session.user.id ?? req.session.user.email, sub)
        // console.log(newUser)
        if(newUser.success) {
            console.log("Successfully updated")
            req.session.user.subscription = sub
            req.session.paymentCode = null
            req.session.payingFor = null
            await req.session.save()
            return res.redirect("/profile/?message=Successful purchase!&success=true")
        } else {
            //Refund process bc the error was with out database
            return res.redirect("/profile/?message=Issue with database&success=false&additional=Contact doulai refunds to refund your purchase")
        }
    } catch (error) {
        console.log("Error: ", error)
        return res.redirect("/profile/?message=Unable to process payment, please try again later&success=false")
    }
}