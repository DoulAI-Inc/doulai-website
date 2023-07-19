import { connectMongo, createUser, updateDemographics } from "@/utils/api";
import { ironOptions } from "@/utils/ironConfig";
import { withIronSessionApiRoute } from "iron-session/next";

export default withIronSessionApiRoute(handler, ironOptions)

async function handler(req, res) {
  await connectMongo()
    let {
      username, 
      email, 
      password,
        age,
        country,
        region,
        incomeBracket,
        raceEthnicity,
        personalRaceDefiniton,
        education,
        personalEducationDefinition,
        pregnancyStatus
      } = req.body
      console.log(req.body)

      if(username || password || email) {
        //Includes any
        if(username && password && email) {
          //Checks if we have all
          let user = req.body
          user.username = username
          user.email = email
          user.password = password
          let data = await createUser(user);
          if(data.success) {
              console.log("Created User: ", data.user)
              data.user.key = null
              data.user.salt = null
              req.session.user = data.user
              // Created user
              await req.session.save()
              console.log("Session: ", req.session.user)
              res.send(data)
          } else {
              console.log("Error: ", data.error)
              return res.json(data)
          }
        }
        return res.json({success: false, error: "Missing required fields"})
      } else {
        //logged in user
        console.log("User is already logged in")
        console.log("Session: ", req.session.user)
        let updated = await updateDemographics({
            user_id: req.session.user.user_id,
            age,
            country,
            region,
            incomeBracket,
            raceEthnicity,
            personalRaceDefiniton,
            education,
            personalEducationDefinition,
            pregnancyStatus
          })
          console.log("Updated: ", updated)
          updated.key = null
          updated.salt = null
          req.session.user = updated
          await req.session.save()
          if(updated) {
            return res.json({success: true})
          } 
          return res.json({success:false, error: "Failed to update user demographics"})
      }
}