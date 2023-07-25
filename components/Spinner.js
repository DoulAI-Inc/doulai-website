import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSpinner } from "@fortawesome/free-solid-svg-icons"

export default function Spinner() {
    return (
        <>
                <FontAwesomeIcon className={`animate-spin my-auto h-full w-full`} icon={faSpinner}></FontAwesomeIcon>
        </>
    )
}