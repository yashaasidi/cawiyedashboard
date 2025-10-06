
import { Link } from 'react-router-dom';
import React, { useState } from 'react'


function Login() {
 
const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#EDE4FF]">
      {/* Decorative background circles to match Figma */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 bottom-10 h-[260px] w-[260px] rounded-full bg-[#CDB7FF] opacity-40 blur-2xl md:h-[340px] md:w-[340px]"></div>
        <div className="absolute -right-10 -top-14 h-[360px] w-[360px] rounded-full bg-[#CDB7FF] opacity-40 blur-2xl md:h-[460px] md:w-[460px]"></div>
      </div>

      {/* Centered container */}
      <div className="relative mx-auto flex min-h-screen max-w-[1280px] items-center justify-center px-4 py-8">
        <div className="w-full rounded-2xl border border-[#D9CCFF] bg-white/90 p-6 shadow-[0_8px_40px_rgba(90,51,255,0.08)] backdrop-blur-md md:p-10 lg:max-w-[720px]">
          <div className="mb-6 text-center md:mb-8">
            <h1 className="text-[20px] font-semibold tracking-tight text-[#6C3BFF] md:text-[22px]">Caawiye System</h1>
            <p className="mt-2 text-xs text-[#7A7A8C] md:text-sm">Please enter your username and password to access the system</p>
          </div>

          <form className="space-y-4 md:space-y-5" onSubmit={(e) => e.preventDefault()}>
            {/* Username */}
            <div>
              <label className="mb-1 block text-xs font-medium text-[#6F6F7B]">Username</label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  className="w-full rounded-md border border-[#E1D8FF] bg-white px-4 py-2.5 text-sm text-[#2A2A2A] outline-none ring-0 transition focus:border-[#8B5CF6] focus:shadow-[0_0_0_3px_rgba(139,92,246,0.15)] placeholder:text-[#B1A7D6]"
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#B1A7D6]">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 12c2.761 0 5-2.239 5-5S14.761 2 12 2 7 4.239 7 7s2.239 5 5 5zm0 2c-3.86 0-7 3.14-7 7h2a5 5 0 0 1 10 0h2c0-3.86-3.14-7-7-7z"/></svg>
                </span>
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-1 block text-xs font-medium text-[#6F6F7B]">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full rounded-md border border-[#E1D8FF] bg-white px-4 py-2.5 text-sm text-[#2A2A2A] outline-none ring-0 transition focus:border-[#8B5CF6] focus:shadow-[0_0_0_3px_rgba(139,92,246,0.15)] placeholder:text-[#B1A7D6]"
               />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                 aria-label={showPassword ? 'Hide password' : 'Show password'}
                 className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#9C8BD9] transition hover:bg-[#F4F0FF] active:scale-95"
               >
                {showPassword ? (
                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 5c-7 0-10 7-10 7s3 7 10 7 10-7 10-7-3-7-10-7zm0 12a5 5 0 110-10 5 5 0 010 10z"/><path d="M12 9a3 3 0 100 6 3 3 0 000-6z"/></svg>
                 ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3.707 2.293l18 18-1.414 1.414-3.157-3.157C15.759 19.59 13.95 20 12 20 5 20 2 13 2 13a17.6 17.6 0 013.822-4.93L2.293 3.707 3.707 2.293zM8.59 7.473A5.01 5.01 0 0112 7c7 0 10 6 10 6a17.5 17.5 0 01-3.029 4.342l-3.099-3.099A5 5 0 009.12 8.003L8.59 7.473z"/></svg>
                  )}
                </button>
              </div>
            </div>
            {/* Submit Button */}
        <Link to={"/dashboard"}>   <button
              type="submit"
              className="mt-1 w-full select-none rounded-md bg-[#7C3AED] py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(124,58,237,0.35)] transition focus:outline-none focus:ring-4 focus:ring-[#C4B5FD]/50 hover:bg-[#6D28D9] active:translate-y-[1px]"
            >
              Log In
            </button>
            </Link> 
         </form>
        </div>
      </div>
    </div>
  )
}

export default Login