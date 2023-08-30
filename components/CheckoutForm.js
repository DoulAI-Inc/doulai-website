import { subscriptions } from "@/utils/standards";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CardElement, Elements, useElements, useStripe } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js";
import { useRouter } from "next/router";
import { useState } from "react";
import Spinner from "./Spinner";


export default function CheckoutForm({
    customerId,
    subscription,
    close,
    setError
}) {
    const stripe = useStripe();
    const router = useRouter()
    const elements = useElements();
    const handleCardInputChange = () => {};

    const [disabled, setDisabled] = useState(false)
    const [priceId, setPriceId] = useState(subscriptions[subscription].priceId)
    const [loading, setLoading] = useState(false)

    const handleCheckoutFormSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        console.log("Price ID: ", priceId)

        const linkData = await fetch("/api/stripe/purchase", {
          method: "POST",
          body: JSON.stringify({
            priceId: priceId
          }),
          headers: {
            "Content-Type":"application/json"
          }
        }).then(res => res.json())
        console.log(linkData)
        if(linkData.success) {
          setLoading(false)
          router.push(linkData.url)
        } else {
          //simulate a loading attempt
          setTimeout(()=>{
            setLoading(false)
            close()
            setError(linkData.error)
          }, 1000)
        }
    }

    return (
        <>
        <div className="fixed z-50 opacity-100 transition duration-300 ease-in-out flex top-0 left-0 w-screen h-screen bg-black/50">
        <div className="bg-white relative w-1/3 px-4 rounded m-auto h-min min-h-max py-4">
        <form className="flex items-center flex-col w-full mt-8" onSubmit={handleCheckoutFormSubmit}>
            <p className="semi text-primaryPink text-center font-rozhaOne">
                {subscriptions[subscription].title}
            </p>
            <p className="large text-primaryPink w-3/4 text-center font-rozhaOne">
               <span className="text-grayPink secondary">One time payment of</span> {subscriptions[subscription].price}
            </p>
          <button className="w-min mt-8 min-w-max mx-auto px-4 py-2 hover:bg-pink-400 transition duration-300 ease-in-out bg-primaryPink text-white rounded" disabled={!stripe && disabled} type="submit">
            {
              loading ? <div className='text-white flex'>
              <div className='text-white mr-2 flex my-auto w-4 h-4'>
                  <Spinner></Spinner>
              </div>
              Loading...
              </div> : "Pay Now"
            }
          </button>
          <button onClick={close} className="w-min absolute bottom-2 right-2 mt-8 min-w-max mx-auto px-4 py-2 transition duration-300 text-primaryPink hover:text-unsaturatedPink rounded" type="submit">
            <FontAwesomeIcon className="h-6" icon={faXmark}></FontAwesomeIcon>
          </button>
        </form>
        </div>
      </div>
        </>
    )
}