import { Playfair_Display } from "next/font/google"
import Link from "next/link"
const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800", "900"]
  })

export default function Navbar() {
    return (
        <div className="w-full flex px-4 py-2 bg-primaryGreen justify-between text-white">
            <Link href={"/"} className={`font-bold text-3xl ${playfair.className}`}>
                DoulAi
            </Link>
            <div className={`flex gap-4 text-lg text-lightGreen ${playfair.className}`}>
                <Link className="hover:text-white hover:font-semibold transition duration-300 ease-in-out" href={"/auth/login"}>Login</Link>
                <Link className="hover:text-white hover:font-semibold transition duration-300 ease-in-out" href={"/auth/signup"}>Signup</Link>
            </div>
        </div>
    )
}