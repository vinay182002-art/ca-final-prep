"use client";

import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      router.push("/dashboard");
    } catch (error) {
      alert("Login failed. Please try again.");
    }
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="w-full max-w-md p-8 rounded-2xl border
                      bg-white dark:bg-gray-900
                      border-gray-200 dark:border-gray-800
                      shadow-lg space-y-6">

        {/* Logo */}
        <div className="flex justify-center">
          <Image src="/logo.svg" alt="Logo" width={48} height={48} />
        </div>

        {/* Title */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-semibold">
            Sign in to CA Final Smart Prep
          </h1>
          <p className="text-sm text-gray-500">
            Prepare calmly. Progress daily.
          </p>
        </div>

        {/* Login Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full px-4 py-3 rounded-xl bg-gray-900 text-white pressable hover-lift"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        {/* Footer */}
        <p className="text-xs text-gray-500 text-center">
          No ads. No spam. Free for CA students.
        </p>
      </div>
    </section>
  );
}
