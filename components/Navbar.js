import Link from "next/link"

export default function Navbar({user}) {
    return (
        <div className="w-full flex px-4 py-2 bg-primaryGreen justify-between text-white">
            <Link href={"/"} className={` text-3xl font-sacramento`}>
                DoulAi
            </Link>
            <div className={`flex gap-4 text-lg text-lightGreen`}>
                <Link className="text-white hover:font-semibold transition duration-300 ease-in-out" href={`/`}>Home</Link>
                {/* <Link className="text-white hover:font-semibold transition duration-300 ease-in-out" href={`/about/`}>About</Link> */}
                {user ? 
                <>
                {
                    user.verified && user.verifiedPayment ?      
                    <>
                    <Link className="text-white hover:font-semibold transition duration-300 ease-in-out" href={`/chat`}>Chat with Doula</Link>              
                    <Link className="text-white hover:font-semibold transition duration-300 ease-in-out" href={`/profile`}>Profile</Link>
                    </> 
                        :                    
                        <></>
                }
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