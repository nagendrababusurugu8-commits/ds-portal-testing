
"use client";

import { useCallback, useEffect, useState } from "react";

export default function PortalGate({
  role,
  children,
}: {
  role: "student" | "mentor";
  children: React.ReactNode;
}) {
  const [ready, setReady] = useState(false);

  const checkSession = useCallback(async () => {
    setReady(false);

    try {
      const response = await fetch("/api/auth/session", {
        method: "GET",
        cache: "no-store",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || data.user?.role !== role) {
        window.location.replace(
          role === "mentor" ? "/mentor/login" : "/login?role=student"
        );
        return;
      }

      setReady(true);
    } catch {
      window.location.replace(
        role === "mentor" ? "/mentor/login" : "/login?role=student"
      );
    }
  }, [role]);

  useEffect(() => {
    checkSession();

    const handlePageShow = () => {
      checkSession();
    };

    const handlePopState = () => {
      checkSession();
    };

    window.addEventListener("pageshow", handlePageShow);
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [checkSession]);

  if (!ready) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          color: "#78859a",
          fontSize: 13,
        }}
      >
        Checking your sign-in…
      </main>
    );
  }

  return <>{children}</>;
}
