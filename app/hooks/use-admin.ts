import { useState, useEffect } from "react";

export function useAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/auth-status`, {
          credentials: "include",
          cache: "no-store",
        });

        const data = await res.json();
        setIsAdmin(data.authenticated === true);
      } catch (err) {
        setIsAdmin(false);
      } finally {
        setChecked(true);
      }
    };

    verify();
  }, []);

  const login = async (password: string) => {
    const res = await fetch("https://api.media6.com.br/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ password }),
    });

    if (!res.ok) return false;

    const data = await res.json();
    if (!data.success) return false;

    setIsAdmin(true);
    return true;
  };

  const logout = async () => {
    await fetch("https://api.media6.com.br/logout", {
      method: "POST",
      credentials: "include",
    });

    setIsAdmin(false);
  };

  return { isAdmin, checked, login, logout };
}
