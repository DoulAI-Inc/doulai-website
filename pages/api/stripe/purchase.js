import { connectMongo } from "@/utils/api";
import generateRandomId from "@/utils/generateRandomUserId";
import { ironOptions } from "@/utils/ironConfig";
import { subscriptions } from "@/utils/standards";
import { withIronSessionApiRoute } from "iron-session/next"
export default withIronSessionApiRoute(handler, ironOptions)

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

async function handler(req, res) {
    await connectMongo()
    const {priceId} = req.body
    console.log("Price ID: ", priceId)
    try {
        const paymentCode = generateRandomId()
        req.session.paymentCode = paymentCode
        let sub = (subscriptions.filter(sub => sub.priceId == priceId))[0]
        if(!sub || typeof sub === "undefined") {
          return res.json({success: false, error: "That product isn't listed"})
        }
        req.session.payingFor = sub.index
        // console.log("Paying for: ", req.session.payingFor)
        // console.log("Payment Code: ", req.session.paymentCode)
        await req.session.save()
        const session = await stripe.checkout.sessions.create({
            line_items: [
              {
                // Provide the exact Price ID (for example, pr_1234) of the product you want to sell
                price: priceId,
                quantity: 1,
              },
            ],
            mode: 'payment',
            success_url: `${process.env.LISTED_URL}/api/stripe/callback/?success=true&code=${req.session.paymentCode}`,
            cancel_url: `${process.env.LISTED_URL}/api/stripe/callback/?success=false&code=${req.session.paymentCode}`,
            automatic_tax: {enabled: true},
          });
          return res.json({success: true, url: session.url})
    } catch (error) {
      console.log(error)
      return res.json({success: false, error: "Error setting up the payment, please try again later"})
    }
}