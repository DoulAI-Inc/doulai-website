import { Playfair_Display } from "next/font/google"
import Link from "next/link"
const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: "800"
  })

export default function Navbar() {
    return (
        <div className="w-full flex px-4 py-2 bg-primaryGreen justify-between text-white">
            <Link href={"/"} className={`font-bold text-3xl ${playfair.className}`}>
                DoulAi
            </Link>
            <div className="flex gap-4 text-lg font-semibold">
                <Link href={"/auth/login"}>Login</Link>
                <Link href={"/auth/signup"}>Signup</Link>
            </div>
        </div>
    )
}