import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
export default function Footer({user}) {
    const [hidden, setHidden] = useState(false)
    let offsetHeight
    let original
    let lastScrollTop
    let reset = 1
    let updatePos
    useEffect(()=>{
        const additional = -50
        original = document.getElementById("footer").offsetHeight
        offsetHeight = original
        lastScrollTop = window.scrollY
        console.log("Offset Height: ", offsetHeight)
        window.addEventListener("scroll", () => {
            const windowYPos = window.pageYOffset || document.documentElement.scrollTop
            // console.log("curr: " ,windowYPos)
            // console.log("last: ", lastScrollTop)
            // console.log("\n\n")
            const scrollingUp = (lastScrollTop > windowYPos) //relative to the offsetheight
            if(Math.abs(lastScrollTop - windowYPos) > 0.5) {
                updatePos = true
                if(scrollingUp && reset == 0) {
                    console.log("Scrolling Up")
                    //Switches to scrolling up
                    reset = 1
                    offsetHeight = windowYPos
                    console.log("OffsetHeight: ", offsetHeight)
                } else if(!scrollingUp && reset == 1) {
                    console.log("Scrolling Down")
                    //Switches to scrolling down
                    reset = 0
                    offsetHeight = windowYPos
                    console.log("OffsetHeight: ", offsetHeight)
                }
            }
            // const nav = document.getElementById("navbar")
            // console.log("Window: ", window.scrollY)
            if((windowYPos >= offsetHeight + additional) && (windowYPos > original)) { //Y position is lower than this bar
                setHidden(true)
            } else {
                setHidden(false)
            }
            if(updatePos) lastScrollTop = windowYPos
        })
    }, [])
    return (
        <div id="footer" className={`w-full bottom-0 sticky h-min ${hidden ? "opacity-0" : "opacity-100"} transition duration-300 ease-in-out flex px-10 py-4 bg-white justify-between text-primaryPink`}>
            <p className={`text-6xl font-rozhaOne`}>
                Connect with us!
            </p>
            <div className={`flex gap-4 text-lg font-semibold text-primaryPink items-center`}>
                <Link href = "https://www.linkedin.com/company/doulai/"><Image src = "/linkedin.png" width = {75} height = {75} alt = "LinkedIn Logo" /></Link>
            </div>
        </div>
    )
}