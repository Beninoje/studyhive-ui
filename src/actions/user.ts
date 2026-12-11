"use server";
import { getBackendUrl } from "@/utils/getBackendUrl";
import { currentUser } from "@clerk/nextjs/server";

export async function getUserOnboardingStatus() {
  const user = await currentUser();
  if (!user) return false;

  const url = getBackendUrl("/users/get-onboarding-status");
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // If you need to send a JWT for auth, add it here
      // "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({ userId: user.id }),
    cache: "no-store",
  });

  if (!res.ok) return false;
  const data = await res.json();
  return data.onboardingCompleted; 
}
export async function getUserProfile() {
  const user = await currentUser();
  if (!user) return false;

  const url = getBackendUrl("/users/get-user-profile");
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // If you need to send a JWT for auth, add it here
      // "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({ userId: user.id }),
    cache: "no-store",
  });

  if (!res.ok) return false;
  const data = await res.json();
  return data.onboardingCompleted; 
}
