// import { connectMongo, changeSubscriptionTo } from "./api.js"
import mongoose from "mongoose"
import * as emoji from "node-emoji"

console.log("Whatsup, I'm going to make all of the following people have premium memberships")
let User
const uri = "mongodb+srv://team:doulaiisbest@doulai.8k487fq.mongodb.net/"
const userSchema = new mongoose.Schema({
    user_id: String,
    username: String,
    email: String,
    salt: String,
    key: String,
    trimester: Number,
    daysIntoTrimester: Number,
    deliveryDate: Date,
    openAiSession: {
      type: Boolean,
      default: false
    },
    todos: [
      {item: String, finished: Boolean}
    ],
    currentDay: Date,
    googleSub: Number,
    lastDayChecked: String,
    createdAt: {type: Date, default: Date.now},
    age: Number, //0-3 that corresponds with the age ranges defined in the survey,
    country: String, //Country codes will correspond to countries
    region: String,
    incomeBracket: Number, //0-4 that corresponds with the 5 income brackets
    raceEthnicity: Number, //0-4 correspond with race, 5 option means that there is a personal definition
    personalRaceDefinition: String,
    education: Number, //0-6 correspond with an educational title, 7 is a personal definition
    personalEducationDefinition: String,
    pregnancyStatus: Number, //0 is pregnant, 1 is have been pregnant, 2 is planning on pregnancy, 3 is none of the above
    verified: {type: Boolean, default: false},
    subscription: {type: Number, default: 0} //0 is free, 1 is regular, 2 is premium
  })
async function connectMongo() {
    console.log("Connection State: " + mongoose.connection.readyState)
    if(mongoose.connection.readyState == 3 || mongoose.connection.readyState == 0) {
      console.log("Connection Ready State: ", mongoose.connection.readyState)
      console.log("Attempting to connect to database")
      await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }).then((res) => {
        console.log("Connected to MongoDB");
      }).catch((err) => {
        console.log("Mongoose Error: " + err);
      });
      User = mongoose.models.User || mongoose.model("User", userSchema)
    } else {
      User = mongoose.models.User || mongoose.model("User", userSchema)
    }
  }
async function changeSubscriptionTo(idOrEmail, subscriptionStatus) {
    if(subscriptionStatus < 0 || subscriptionStatus > 2) {
      return {success: false, error: "Index is out of bounds"}
    }
    if(!subscriptionStatus) {
      return {success: false, error: "No Subscription Status provided"}
    }
    try {
      let updated = await User.findOneAndUpdate({
        $or: [
          {user_id: idOrEmail},
          {email: idOrEmail}
        ]
      }, {
        $set: {
          subscription: subscriptionStatus
        }
      }, {
        new: true
      })
      if(!updated) {
        return {success: false, error: "No user exists"}
      }
      return {success: true, user: updated}
    } catch (error) {
      return {success: false, error}
    }
  }
let emails = [
    // "diorrw@gmail.com",
    // "kwillsun@exeter.edu",
    "azwebb@exeter.edu"
]

async function upgradeUsers() {
    // let data = await fetch("http://worldtimeapi.org/api/timezone/Africa").then(res => res.json())
    // console.log(data)
    await connectMongo()
    for(let i = 0; i < emails.length; i++) {
        let email = emails[i]
        console.log(`Email: ${email}`)
        let user = await changeSubscriptionTo(email, 2)
        if(user.success) {
          console.log(emoji.emojify(`User at ${email} now has a premium membership :grin: :star:`))
        } else {
          console.log(emoji.emojify(`Something went wrong upgrading ${email}'s membership :sob:, error: ${user.error}`))
        }
    }
    console.log(emoji.emojify("\nDone with process :grin: :smile: :star:\n\n"))
    process.exit(0)
}

upgradeUsers()
// console.log("hi")