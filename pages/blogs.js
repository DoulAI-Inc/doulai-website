// import { useRouter } from "next/router";
import { withIronSessionSsr } from "iron-session/next";
import { ironOptions } from "@/utils/ironConfig";
import {
  checkForUser,
  connectMongo,
  deleteTokenFor,
  findToken,
  updateUser,
} from "@/utils/api";
import obtainSessionUser from "@/utils/obtainSessionUser";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear, faSpinner, faWrench, faXmark } from "@fortawesome/free-solid-svg-icons";
import Spinner from "@/components/Spinner";
import Link from "next/link";

export const getServerSideProps = withIronSessionSsr(async function ({
  req,
  res,
}) {
  await connectMongo();
  let user = null;
  // if(user) {
  //   delete user.key
  //   delete user.salt
  //   console.log("User: ", user)
  //   console.log("Key: " + user.keys)
  //   req.session.user = user
  //   await req.session.save()
  // }
  console.log("Session User in Profile View: ", req.session.user);
  console.log(`Undefined ${req.session.user === undefined}`);
  if (!req.session.user?.verified) {
    return {
      redirect: {
        destination:
          "/?reasonKicked=You can't access your profile until you verify your email",
        permanent: true,
      },
    };
  }
  if (
    !req.session.user ||
    req.session.user === undefined ||
    !req.session.user.verified
  ) {
    return {
      redirect: {
        destination: "/",
        permanent: true,
      },
    };
  }
  return { props: { user: req.session.user ?? null } };
},
ironOptions);

export default function Page() {
  return (
    <div className="flex h-screen w-screen items-center">
      <Link href={"/"}>
        <FontAwesomeIcon
          className="w-8 h-8 hover:text-unsaturatedPink duration-300 transition ease-in-out fixed cursor-pointer text-primaryPink top-4 right-4"
          icon={faXmark}
        ></FontAwesomeIcon>
      </Link>
      <div className="flex flex-col space-y-2 w-min min-w-max mx-auto">
        <FontAwesomeIcon
          className={`w-12 animate-bounce h-12 mx-auto text-unsaturatedPink`}
          icon={faWrench}
        ></FontAwesomeIcon>
        <p className="semi text-primaryPink font-semibold text-center">
          Coming Soon...
        </p>
      </div>
    </div>
  );
}
