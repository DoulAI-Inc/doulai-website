import mongoose, { mongo } from "mongoose"

const uri = process.env.MONGO_URI
import { convertHexToBuffer, deriveKeyFromPassword, encryptPassword } from '@/utils/encryptPassword';
import generateRandomId from "@/utils/generateRandomUserId";


export default async function connectMongo() {
  // if(mongoose.connection.readyState == 3 || mongoose.connection.readyState == 0) {
    console.log("Connection: ", mongoose.connection)
    console.log("Attempting to connect to database")
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }).then((res) => {
      console.log("Connected to MongoDB");
    }).catch((err) => {
      console.log("Mongoose Error: " + err);
    });
  // }
}


const userSchema = new mongoose.Schema({
  user_id: String,
  username: String,
  email: String,
  salt: String,
  key: String,
  trimester: Number,
  todos: [String],
  createdAt: {type: Date, default: Date.now},
  streakStart: Date,
  streakEnd: Date
})

const User = mongoose.models.User ?? mongoose.model("User", userSchema)

export async function createUser(username, email, password) {
  let { salt, key } = await encryptPassword(password)
  let user_id = generateRandomId()
  console.log(`Id: ${user_id}`)
  console.log(`Salt: ${salt}\nKey: ${key}`)
  let checkingForUser = await User.findOne(
    {
      $or: [
        {username},
        {email}
      ]
    }
    )
  if(password.length < 6) {
    console.log("Password is less than 6 characters")
    return {success: false, error: "Password must be more than 6 characters"}
  }
  if(checkingForUser) {
    console.log("User already exists")
    return {success: false, error: "User already exists"}
  } 
  let newUser = User({
    user_id,
    username, email, salt, key
  });
  const saved = await newUser.save()
  console.log("New User: ", saved)
  return {success: true, user: saved};
}

export async function updateTodos(user_id, todos) {
  let updated = await User.updateOne({user_id}, {
    $set: {
      todos
    }
  })
  console.log("Updated: ", updated)
  if(!updated) {
    console.log("All is well")
    return { success: false, error: "Couldn't add new todo"}
  }
  return {success: true, user: updated}
}

export async function checkForUser(usernameOrEmail) {
  let user = await User.findOne({
    $or: [
      {username: usernameOrEmail},
      {email: usernameOrEmail}
    ]
  })
  return user
}

export async function loginUser(usernameOrEmail, password) {
  let user = await User.findOne({
    $or: [
      {username: usernameOrEmail},
      {email: usernameOrEmail}
    ]
  })
  if(user) {
    let salt = user.salt
    let { keyString} = await deriveKeyFromPassword(password, convertHexToBuffer(salt))
    console.log(`User Key: ${user.key} and or generated key: ${keyString}`)
    if(user.key == keyString) return { success: true, user: user}
    return { success: false, error: "Incorrect password" }
  } else {
    return { success: false, error: "User with that username or email doesn't exist" }
  }
}
