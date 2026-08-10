import React, { useState, useRef } from "react";
import Header from "./Header";
import { checkValidateData } from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/Firebase";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const navigate = useNavigate();
  const HandleButtonClick = () => {
    //Validate the form data
    console.log(emailRef.current.value, passwordRef.current.value);

    const email = emailRef.current.value;
    const password = passwordRef.current.value;
    const message = checkValidateData(email, password);
    setErrorMessage(message);
    if (message) return;

    //sign in sign up logic here

    if (!isSignInForm) {
      // Sign up logic
      createUserWithEmailAndPassword(
        auth,
        emailRef.current.value,
        passwordRef.current.value,
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;
          updateProfile(user, {
            displayName: nameRef.current.value,
            photoURL: "https://example.com/jane-q-user/profile.jpg",
          })
            .then(() => {
              // Profile updated!
              // ...
              navigate("/browse");
            })
            .catch((error) => {
              // An error occurred
              // ...
              setErrorMessage(error.message);
            });
          console.log("User signed up:", user);

          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorMessage + " (" + errorCode + ")");
          // ..
        });
    } else {
      // Sign in logic
      signInWithEmailAndPassword(
        auth,
        emailRef.current.value,
        passwordRef.current.value,
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          // ...
          console.log("User signed in:", user);
          navigate("/browse");
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
        });
    }
  };
  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div>
      <Header />

      <div className="relative w-screen h-screen">
        {/* Background Image */}
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src="https://i.pinimg.com/1200x/3b/88/8a/3b888ae33caddd009ea0262a6dace304.jpg"
          alt="Background"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Main Content */}
        <div className="absolute inset-0 flex items-center justify-between px-10 md:px-20">
          {/* Left Content */}
          <div className="max-w-xl text-white">
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Unlimited movies,
              <br />
              TV shows and more.
            </h1>

            <p className="mt-6 text-2xl font-semibold">
              Watch anywhere. Cancel anytime.
            </p>

            <p className="mt-3 text-lg text-gray-300">
              Ready to watch? Sign in to continue.
            </p>
          </div>

          {/* Login Form */}
          <div className="hidden md:block">
            <form
              onSubmit={handleSubmit}
              className="w-107.5 bg-black/60 rounded-md px-16 py-14 shadow-2xl"
            >
              <h1 className="text-white text-3xl font-bold mb-8">
                {isSignInForm ? "Sign In" : "Sign Up"}
              </h1>

              {/* Name Field */}
              {!isSignInForm && (
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full h-14 mb-4 px-4 rounded bg-[#333333]/80 text-white placeholder-gray-400 border border-gray-600 focus:border-white focus:outline-none"
                />
              )}

              {/* Email */}
              <input
                ref={emailRef}
                type="email"
                placeholder="Email or mobile number"
                className="w-full h-14 mb-4 px-4 rounded bg-[#333333]/80 text-white placeholder-gray-400 border border-gray-600 focus:border-white focus:outline-none"
              />

              {/* Password */}
              <input
                ref={passwordRef}
                type="password"
                placeholder="Password"
                className="w-full h-14 mb-6 px-4 rounded bg-[#333333]/80 text-white placeholder-gray-400 border border-gray-600 focus:border-white focus:outline-none"
              />
              <p className="text-red-500 text-sm mb-4">{errorMessage}</p>
              {/* Button */}
              <button
                type="submit"
                className="w-full h-12 rounded bg-[#E50914] hover:bg-[#C11119] text-white font-semibold transition duration-300"
                onClick={HandleButtonClick}
              >
                {isSignInForm ? "Sign In" : "Sign Up"}
              </button>

              {/* Remember Me */}
              {isSignInForm && (
                <div className="flex items-center justify-between mt-4 text-sm text-gray-400">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-red-600" />
                    Remember me
                  </label>

                  <a href="#" className="hover:underline">
                    Need help?
                  </a>
                </div>
              )}

              {/* Toggle */}
              <p className="mt-10 text-gray-400">
                {isSignInForm
                  ? "New to Netflix? "
                  : "Already have an account? "}

                <span
                  onClick={toggleSignInForm}
                  className="text-white font-semibold cursor-pointer hover:underline"
                >
                  {isSignInForm ? "Sign up now." : "Sign in now."}
                </span>
              </p>

              {/* Footer */}
              <p className="mt-4 text-xs text-gray-500 leading-5">
                This page is protected by Google reCAPTCHA to ensure you're not
                a bot.
                <span className="text-blue-500 hover:underline cursor-pointer">
                  {" "}
                  Learn more.
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
