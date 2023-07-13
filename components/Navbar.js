import { Playfair_Display } from "next/font/google"
import Link from "next/link"
const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800", "900"]
  })

export default function Navbar({user}) {
    return (
        <div className="w-full flex px-4 py-2 bg-primaryGreen justify-between text-white">
            <Link href={"/"} className={`font-bold text-3xl font-playfair`}>
                DoulAi
            </Link>
            <div className={`flex gap-4 text-lg text-lightGreen`}>
                {user ? 
                <>
                    <Link className="text-white hover:font-semibold transition duration-300 ease-in-out" href={`/profile/${user.user_id}`}>Profile</Link>
                    <Link className="text-white hover:font-semibold transition duration-300 ease-in-out" href={"/api/logout"}>Logout</Link>                
                </> : 
                <>
                    <Link className="text-white hover:font-semibold transition duration-300 ease-in-out" href={"/auth/login"}>Login</Link>
                    <Link className="text-white hover:font-semibold transition duration-300 ease-in-out" href={"/auth/signup"}>Signup</Link>                
                </>}
            </div>
        </div>
    )
}