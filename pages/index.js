import Navbar from '@/components/Navbar'
import { withIronSessionSsr } from 'iron-session/next'
import { ironOptions } from '@/utils/ironConfig'
import { checkForUser, connectMongo } from '@/utils/api'

export const getServerSideProps = withIronSessionSsr(async function({req, res}) {
  await connectMongo()
  let user = null
  if(req.session.user) {
   user = await checkForUser(req.session.user.username)
  }
  console.log("Session User: ", req.session.user)
  return {props: {user: user ? req.session.user : null}}
}, ironOptions)

export default function Page({user}) {
  return (
    <div>
      <Navbar user={user}></Navbar>
      <div className="text-center text-white mt-32">
        <div className="text-7xl font-sacramento">DoulAi</div>
        <div className="text-xl w-1/4 mx-auto text-teal-100">Your comprehensive guide to a healthy pregnancy</div>
      </div>
        {user ? 
        <>
        <div className={`text-4xl font-bold mx-auto text-white text-center mt-8`}>
          <span className='text-3xl font-semibold text-teal-100'>Hey</span> {user.username}
        </div>
        </> :
        <>
        <div className={`mt-8 w-5/12 bg-lightGreen mx-auto px-10 py-6 text-center rounded font-playfair`}>
          <div className="text-2xl mx-auto">
            Quick Questionnaire:
          </div>
        </div>
        </>
        }
    </div>
  )
}
