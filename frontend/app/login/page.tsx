import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f6f8fa] px-4">
      {/* Main Card */}
      <div className="w-full max-w-[380px] rounded-xl bg-[#4b83b4] px-7 py-8 text-white shadow-md">
        
        {/* Brand Header */}
        <div className="flex items-center gap-3.5">
          {/* Logo Square Placeholder */}
          <div className="h-11 w-11 shrink-0 rounded-sm bg-[#a3e0b8]" />
          <div>
            <h2 className="text-[19px] font-semibold leading-tight tracking-tight">
              CareConnect
            </h2>
            <p className="text-[11px] text-white/90">
              Hospital Unified Communications
            </p>
          </div>
        </div>

        {/* Page Title */}
        <h1 className="mt-4 text-[24px] font-bold tracking-tight">
          Log In
        </h1>

        {/* Form */}
        <form className="mt-4 space-y-3.5">
          <div>
            <label
              htmlFor="username"
              className="block text-[12px] font-medium text-white/95"
            >
              User
            </label>
            <input
              id="username"
              type="text"
              placeholder="Username"
              className="mt-1.5 w-full rounded-md bg-white px-3 py-2 text-[13px] text-slate-800 placeholder-[#9fb6cc] focus:outline-none focus:ring-2 focus:ring-[#a3e0b8]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-[12px] font-medium text-white/95"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Password"
              className="mt-1.5 w-full rounded-md bg-white px-3 py-2 text-[13px] text-slate-800 placeholder-[#9fb6cc] focus:outline-none focus:ring-2 focus:ring-[#a3e0b8]"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-5">
            <button
              type="submit"
              className="w-full cursor-pointer rounded-md bg-[#a3e0b8] py-2 text-[13px] font-semibold text-white transition hover:bg-[#91d4a8]"
            >
              Sign in
            </button>
          </div>
        </form>

        {/* Divider & Footer Link */}
        <hr className="mt-4 border-white/50" />
        <p className="mt-3 text-center text-[12px] text-white/95">
          No account yet?{" "}
          <Link href="/signup" className="hover:underline">
            Sign up
          </Link>
        </p>

      </div>
    </main>
  );
}