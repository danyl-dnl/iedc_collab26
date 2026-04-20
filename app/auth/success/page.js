"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AuthSuccess() {
  const router = useRouter();

  useEffect(() => {
    const checkAuthAndProfile = async () => {
      try {
        const backendUrl =
          process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

        // Check if user is authenticated
        const authResponse = await fetch(`${backendUrl}/auth/verify`, {
          credentials: "include", // Include cookies
        });

        const authData = await authResponse.json();

        if (!authData.isValid) {
          router.push("/");
          return;
        }

        // Check if user profile is complete
        const profileResponse = await fetch(`${backendUrl}/api/profile`, {
          credentials: "include",
        });

        const profileData = await profileResponse.json();

        if (profileData.success && profileData.data.profile) {
          // Profile exists and is complete
          router.push("/home");
        } else {
          // Profile not complete, redirect to complete profile
          router.push("/complete-profile");
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        router.push("/");
      }
    };

    checkAuthAndProfile();
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Checking your profile...</p>
      </div>
    </div>
  );
}
