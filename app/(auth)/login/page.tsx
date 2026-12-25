
"use client";

import Link from "next/link";

const Login = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-surface p-6">
      <form className="w-full max-w-sm space-y-6 rounded-xl bg-brand-white p-8 shadow-sm">

        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-brand-black">
            Welcome Back
          </h2>
          <p className="text-sm text-brand-gray">
            Sign in to your account to continue.
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-brand-black"
          >
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            required
            className="w-full rounded-lg border border-brand-border bg-brand-surface px-4 py-3 text-sm text-brand-black outline-none transition placeholder:text-brand-muted focus:border-brand-black focus:ring-2 focus:ring-brand-black/10"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="password"
            className="text-sm font-medium text-brand-black"
          >
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            required
            className="w-full rounded-lg border border-brand-border bg-brand-surface px-4 py-3 text-sm text-brand-black outline-none transition placeholder:text-brand-muted focus:border-brand-black focus:ring-2 focus:ring-brand-black/10"
          />
        </div>

        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-sm font-medium text-brand-gray transition hover:text-brand-orange"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-brand-black py-3 font-semibold text-brand-white transition duration-300 hover:bg-brand-orange"
        >
          Login
        </button>

        <p className="text-center text-sm text-brand-gray">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-brand-black transition hover:text-brand-orange"
          >
            Sign up
          </Link>
        </p>

      </form>
    </div>
  );
};

export default Login;
