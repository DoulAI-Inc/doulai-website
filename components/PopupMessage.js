import { useEffect, useState } from "react"

export default function PopupMessage({message, close, additional, success}) {
    const [fade, setFade] = useState(false)
    useEffect(() => {
        setFade(false)
        setTimeout(()=>{
            setFade(true)
            setTimeout(()=>{
                close()
            }, 700)
        }, 3000)
    }, [])
    return (
        <div className={`fixed z-50 small flex break-words flex-col right-4 mx-auto max-w-1/4 text-end transition duration-700 ease-in-out ${fade ? "opacity-0" : "!opacity-100"} ${success ? "bg-green-300 text-green-600" : "bg-red-300 text-rose-600"} py-4 rounded px-6`}>
            <span className="tertiary font-semibold">
                {message}
            </span>
            {additional}

        </div>
    )
}