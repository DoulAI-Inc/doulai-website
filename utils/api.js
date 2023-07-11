import mongoose from "mongoose"

const uri = "mongodb+srv://team:doulaiisbest@doulai.8k487fq.mongodb.net/"
import { encryptPassword } from './encryptPassword';

mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }).then((res) => {
    console.log("Connected to MongoDB");
  }).catch((err) => {
    console.log(err);
  });

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  salt: String,
  key: String
})

const User = mongoose.models.User ?? mongoose.model("User", userSchema)

async function createUser(username, email, password) {
  let { salt, key } = await encryptPassword(password)
  console.log(`Salt: ${salt}\nKey: ${key}`)
  let checkingForProf = await User.findOne({username: username})
  if(checkingForProf) {
    return {success: false, error: "User already exists"}
  } 
  let newProfile = User({
    username, email, salt, key
  });
  const saved = await newProfile.save()
  console.log("New User: ", saved)
  return {success: true, user: saved};
}
  
module.exports = {
  createUser
}