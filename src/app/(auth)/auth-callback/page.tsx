"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import Spinner from "@/components/ui/spinner";

export default function AuthCallback() {
  const router = useRouter();
  const { isSignedIn, getToken } = useAuth();

  useEffect(() => {
    const abortController = new AbortController();
    
    const syncUser = async () => {
      if (!isSignedIn) return;
      
      try {
        const jwtToken = await getToken();
        if (!jwtToken) return;
        
        const res = await fetch("/api/sync-user", {
          method: "POST",
          headers: { "Authorization": `Bearer ${jwtToken}` },
        });
        
        if (res.ok) {
          router.push("/onboarding");
        } else {
          router.push("/");
        }
      } catch (error: any) {
        if (error.name === 'AbortError') return; // Ignore aborted requests
        console.error("Auth callback error:", error);
        router.push("/");
      }
    };
    
    syncUser();
    
    return () => abortController.abort(); // Cleanup on unmount
  }, [isSignedIn, getToken, router]);

  return (
    <div className="flex items-center justify-center flex-col h-screen relative">
      <div className="flex flex-col items-center space-y-4">
        <Spinner size="lg" />
        <div className="text-center space-y-2">
          <h2 className="text-xl font-semibold text-foreground">
            Verifying your account...
          </h2>
          <p className="text-sm text-muted-foreground">
            Please wait while we set up your experience
          </p>
        </div>
      </div>
    </div>
  );
} 