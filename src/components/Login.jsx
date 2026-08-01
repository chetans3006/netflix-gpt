import React, { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [showSignInForm, setShowSignInForm] = useState(true);

  const toggleSignInForm = () => {
    setShowSignInForm(!showSignInForm);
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
                {showSignInForm ? "Sign In" : "Sign Up"}
              </h1>

              {/* Name Field */}
              {!showSignInForm && (
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full h-14 mb-4 px-4 rounded bg-[#333333]/80 text-white placeholder-gray-400 border border-gray-600 focus:border-white focus:outline-none"
                />
              )}

              {/* Email */}
              <input
                type="email"
                placeholder="Email or mobile number"
                className="w-full h-14 mb-4 px-4 rounded bg-[#333333]/80 text-white placeholder-gray-400 border border-gray-600 focus:border-white focus:outline-none"
              />

              {/* Password */}
              <input
                type="password"
                placeholder="Password"
                className="w-full h-14 mb-6 px-4 rounded bg-[#333333]/80 text-white placeholder-gray-400 border border-gray-600 focus:border-white focus:outline-none"
              />

              {/* Button */}
              <button
                type="submit"
                className="w-full h-12 rounded bg-[#E50914] hover:bg-[#C11119] text-white font-semibold transition duration-300"
              >
                {showSignInForm ? "Sign In" : "Sign Up"}
              </button>

              {/* Remember Me */}
              {showSignInForm && (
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
                {showSignInForm
                  ? "New to Netflix? "
                  : "Already have an account? "}

                <span
                  onClick={toggleSignInForm}
                  className="text-white font-semibold cursor-pointer hover:underline"
                >
                  {showSignInForm ? "Sign up now." : "Sign in now."}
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
