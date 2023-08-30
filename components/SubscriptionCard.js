import { faArrowRight, faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { loadStripe } from "@stripe/stripe-js";
import Image from "next/image";
import {
  CardElement,
  Elements,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useState } from "react";

export default function SubscriptionCard({
  subscription,
  activeSubscription,
  split,
  upgradeTo,
  showingCheckout
}) {

  return (
    <>
      <div
        onClick={subscription.index > activeSubscription ? upgradeTo : ()=>{}}
        className={`w-1/${split} ${
          subscription.index > activeSubscription ? "group cursor-pointer" : ""
        } h-72 flex flex-col z-0 hover:-translate-y-3 hover:-rotate-3 transition-all duration-300 ease-in-out bg-primaryPink text-start px-6 py-4 rounded`}
      >
        {/* <div></div> */}
        <p className="semi font-rozhaOne text-white">{subscription.title}</p>
        {subscription.index == activeSubscription ? (
          <>
            <FontAwesomeIcon
              className="px-2 py-1 w-4 rounded-full text-primaryPink bg-white"
              icon={faCheck}
            ></FontAwesomeIcon>
          </>
        ) : null}
        <ul className="flex w-3/4 mt-2 flex-col text-white questrial">
          {subscription.benefits.map((benefit, i) => (
            <li key={`cardItem${i}`} className="small">
              {benefit}
            </li>
          ))}
        </ul>
        {subscription.index > activeSubscription ? (
          <div className="flex transition duration-300 ease-in-out font-bold text-rose-700/25 group-hover:text-white mt-auto">
            Upgrade
            <FontAwesomeIcon
              className="px-2 py-1 ml-2 rounded-full text-primaryPink  group-hover:bg-white"
              icon={faArrowRight}
            ></FontAwesomeIcon>
          </div>
        ) : null}
      </div>
    </>
  );
}
