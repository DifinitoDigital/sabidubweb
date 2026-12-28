import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/router";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Example: How to use the API URL for email verification in React
const apiUrl = process.env.NEXT_PUBLIC_API_URL || process.env.API_URL || 'http://localhost:4000';

export default function VerifyEmailSuccess() {
  const router = useRouter();
  const [result, setResult] = useState<{ error?: boolean | string; message?: string | string[]; redirectType?: string; alreadyVerified?: boolean; statusCode?: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [userType, setUserType] = useState<string | null>(null);

  useEffect(() => {
    if (!router.isReady) return;

    const params = new URLSearchParams(window.location.search);
    const email = params.get('email');
    const token = params.get('token');
    const userTypeParam = params.get('userType');

    // Set userType from the URL; remember it for this visit, because the
    // URL is cleared below and going back or reloading would lose it.
    if (userTypeParam) {
      setUserType(userTypeParam);
      try { sessionStorage.setItem('sd_verify_user_type', userTypeParam); } catch {}
    } else {
      try {
        const saved = sessionStorage.getItem('sd_verify_user_type');
        if (saved) setUserType(saved);
      } catch {}
    }

    if (email && token) {
      // Clear URL parameters immediately
      router.replace('/verify-email-success', undefined, { shallow: true });

      const isStudent = userTypeParam === 'student';
      const endpoint = isStudent ? '/auth/verify-email' : `/auth/school/verify-email?email=${email}&token=${token}`;
      let fetchOptions: RequestInit;

      if (isStudent) {
        fetchOptions = {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'ngrok-skip-browser-warning': '69420'
          },
          body: JSON.stringify({ token })
        };
      } else {
        fetchOptions = {
          method: 'GET',
          headers: {
            'ngrok-skip-browser-warning': '69420'
          }
        };
      }

      fetch(`${apiUrl}${endpoint}`, fetchOptions)
        .then(async res => {
          const data = await res.json().catch(() => ({}));
          const outcome = res.ok ? data : { ...data, error: true };
          setResult(outcome);
          try { sessionStorage.setItem('sd_verify_result', JSON.stringify(outcome)); } catch {}
          setLoading(false);
        })
        .catch(() => {
          setResult({ error: true, message: "network" });
          setLoading(false);
        });
    } else if (!result) {
      // Reload after the URL was cleared: show the outcome from this visit.
      try {
        const saved = sessionStorage.getItem('sd_verify_result');
        if (saved) setResult(JSON.parse(saved));
      } catch {}
      if (loading) setLoading(false);
    }
  }, [router.isReady, router, result, loading]);

  const failed = !!result?.error;
  const already = !!result?.alreadyVerified;
  const noLink = !loading && !result;

  useEffect(() => {
    if (loading || failed || noLink) return;
    // Confetti effect once verified
    const confetti = () => {
      // Updated colors to include the theme primary color #014751
      const colors = ["#014751", "#FFEDB1", "#ffdb82", "#4CAF50", "#ffffff"];
      const confettiCount = 100;

      for (let i = 0; i < confettiCount; i++) {
        createConfetti(colors[Math.floor(Math.random() * colors.length)]);
      }
    };

    const createConfetti = (color: string) => {
      const confetti = document.createElement("div");
      confetti.style.backgroundColor = color;
      confetti.style.width = "10px";
      confetti.style.height = "10px";
      confetti.style.position = "fixed";
      confetti.style.top = "-10px";
      confetti.style.left = Math.random() * window.innerWidth + "px";
      confetti.style.borderRadius = "50%";
      confetti.style.opacity = "0.7";
      confetti.style.pointerEvents = "none";
      document.body.appendChild(confetti);

      const animation = confetti.animate(
        [
          {
            transform: `translate(${Math.random() * 200 - 100}px, 0px)`,
            opacity: "0.7",
          },
          {
            transform: `translate(${Math.random() * 400 - 200}px, ${window.innerHeight
              }px)`,
            opacity: "0",
          },
        ],
        {
          duration: Math.random() * 2000 + 1500,
          easing: "cubic-bezier(.25,.46,.45,.94)",
        }
      );

      animation.onfinish = () => confetti.remove();
    };

    confetti();
  }, [loading, failed, noLink]);

  const handleLoginClick = () => {
    setIsRedirecting(true);
  };

  return (
    <>
      <Head>
        <title>
          Email Verified - SabiDub | Educational Excellence in Nigeria
        </title>
        <meta
          name="description"
          content="Your email has been successfully verified. Welcome to SabiDub!"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main className="min-h-screen bg-white flex items-center justify-center px-4 pt-24 pb-12">
        <div className="max-w-md w-full">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white border border-gray-100 shadow-sm rounded-2xl p-8 text-center relative overflow-hidden"
          >
            {loading ? (
              <div className="py-10" role="status" aria-live="polite">
                <div className="w-10 h-10 mx-auto mb-5 border-4 border-[#014751]/20 border-t-[#014751] rounded-full animate-spin" />
                <p className="text-gray-600">Verifying your email…</p>
              </div>
            ) : failed || noLink ? (
              <div className="py-2" role="alert">
                <div className="w-20 h-20 bg-amber-50 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <svg className="w-11 h-11 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  </svg>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-4">
                  {noLink ? "Open the link from your email" : result?.message === "network" ? "We couldn't reach SabiDub" : "This link has expired"}
                </h1>
                <p className="text-gray-600 mb-8">
                  {noLink
                    ? "To verify your account, open the verification link we sent to your email."
                    : result?.message === "network"
                      ? "Check your internet connection, then open the link from your email again."
                      : "Verification links work for a limited time. Sign in to SabiDub and we'll send you a new verification email. If you already verified your account, just sign in."}
                </p>
                <div className="space-y-4">
                  <a
                    href={userType === 'staff' ? "https://portal.sabidub.com/auth/staff/signin" : userType === 'school' ? "https://portal.sabidub.com/auth/school/signin" : "https://student.portal.sabidub.com/signin"}
                    className="block w-full bg-[#014751] text-white py-3 rounded-lg hover:bg-[#013b43] transition-all font-medium"
                  >
                    Sign in
                  </a>
                  <Link href="/contact" className="block w-full bg-white border border-gray-200 text-[#014751] py-3 rounded-lg hover:bg-gray-50 transition-all font-medium">
                    Contact Support
                  </Link>
                </div>
              </div>
            ) : (
            <>
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-[#014751]/10 rounded-full mx-auto mb-6 flex items-center justify-center"
            >
              <svg
                className="w-12 h-12 text-[#014751]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold text-gray-900 mb-4"
            >
              {already ? "Your email is already verified" : "Email Verified Successfully!"}
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-gray-600 mb-8"
            >
              {userType === 'student' || result?.redirectType === 'student'
                ? "Your student account is successfully verified. You can now log in to the web portal using the button below. If you are using the SabiDub mobile app, please return to the app on your phone to log in."
                : userType === 'ambassador' || result?.redirectType === 'ambassador'
                  ? "Your ambassador account is successfully verified. You can now log in to your dashboard to start managing your referrals and tracking your performance."
                : userType === 'tutor_support' || result?.redirectType === 'tutor_support'
                  ? "Your partner account is successfully verified. You can now log in to your dashboard to start earning payouts and managing your support network."
                  : "Thank you for verifying your email address. Your account is now fully activated and you can access all features of SabiDub."}
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-4"
            >
              <a
                href={
                  result?.redirectType === 'system_staff' || userType === 'staff'
                    ? "https://portal.sabidub.com/auth/staff/signin"
                    : result?.redirectType === 'school_staff' || userType === 'school'
                      ? "https://portal.sabidub.com/auth/school/signin"
                      : result?.redirectType === 'ambassador' || userType === 'ambassador'
                        ? "https://portal.sabidub.com/ambassador/login"
                        : result?.redirectType === 'student' || userType === 'student'
                          ? "https://student.portal.sabidub.com/signin"
                          : result?.redirectType === 'tutor_support' || userType === 'tutor_support'
                            ? "https://portal.sabidub.com/tutor-support/login"
                            : "https://student.portal.sabidub.com/signin" // Default: most people verifying are students
                }
                onClick={handleLoginClick}
                className="block w-full bg-[#014751] text-white py-3 rounded-lg hover:bg-[#013b43] transition-all font-medium relative overflow-hidden group"
              >
                <span className={`${isRedirecting ? 'opacity-0' : 'opacity-100'} transition-opacity`}>
                  {userType === 'student' || result?.redirectType === 'student' || (!userType && !result?.redirectType)
                    ? "Login to Student Portal"
                    : userType === 'ambassador' || result?.redirectType === 'ambassador'
                      ? "Login to Ambassador Portal"
                      : userType === 'tutor_support' || result?.redirectType === 'tutor_support'
                        ? "Login to Tutor Dashboard"
                        : "Login to Your Account"}
                </span>
                {isRedirecting && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </a>
              <Link
                href="/"
                className="block w-full bg-white border border-gray-200 text-[#014751] py-3 rounded-lg hover:bg-gray-50 transition-all font-medium group relative overflow-hidden"
              >
                <span className="relative z-10">Back to Home</span>
                <div className="absolute inset-0 bg-gray-50 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </Link>
            </motion.div>
            </>
            )}

            {/* Decorative Elements - Updated to use #014751 theme */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#014751] via-[#026e7d] to-[#014751]"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#014751]/5 rounded-full blur-2xl"></div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#014751]/5 rounded-full blur-2xl"></div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-center"
          >
            <p className="text-gray-600 text-sm">
              Need help?{" "}
              <Link
                href="/contact"
                className="text-[#014751] hover:text-[#026e7d] transition-colors font-medium"
              >
                Contact Support
              </Link>
            </p>
          </motion.div>
        </div>
      </main>

      <Footer showAppDownload={false} />
    </>
  );
}
