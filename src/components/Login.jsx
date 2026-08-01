import React from "react";
import Header from "./Header";

const Login = () => {
  return (
    <div>
      <Header />

      <div className="relative w-screen h-screen">
        {/* Background Image */}
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpUmDbOq4BmUSnGKKCHc6sAqAnqvLIYQdnCfzwNORIou39ow3Fvlw5h59u&s=10"
          alt="Background"
        />

        {/* Overlay */}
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
            <form className="w-430px bg-black/75 rounded-md px-16 py-14 shadow-2xl">
              <h1 className="text-white text-3xl font-bold mb-8">Sign In</h1>

              <input
                type="text"
                placeholder="Email or mobile number"
                className="w-full h-14 mb-4 px-4 rounded bg-[#333333]/80 text-white placeholder-gray-400 border border-gray-600 focus:border-white focus:outline-none"
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full h-14 mb-6 px-4 rounded bg-[#333333]/80 text-white placeholder-gray-400 border border-gray-600 focus:border-white focus:outline-none"
              />

              <button
                type="submit"
                className="w-full h-12 rounded bg-[#E50914] hover:bg-[#C11119] text-white font-semibold transition duration-200"
              >
                Sign In
              </button>

              <div className="flex items-center justify-between mt-4 text-sm text-gray-400">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-gray-500" />
                  Remember me
                </label>

                <a href="#" className="hover:underline">
                  Need help?
                </a>
              </div>

              <p className="mt-12 text-gray-500">
                New to Netflix?{" "}
                <span className="text-white font-medium hover:underline cursor-pointer">
                  Sign up now.
                </span>
              </p>

              <p className="mt-4 text-xs text-gray-500 leading-5">
                This page is protected by Google reCAPTCHA to ensure you're not
                a bot.
                <span className="text-blue-500 cursor-pointer hover:underline">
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
