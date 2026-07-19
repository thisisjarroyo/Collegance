import Link from "next/link";
import { SignupForm } from "./signup-form";

export default function SignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-10 w-10 text-[#4c328a]"
              aria-hidden="true"
            >
              <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 11-6-11-6z" />
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Create your account
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Join Collegance and start planning your future
          </p>
        </div>
        <SignupForm />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-[#4c328a] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
