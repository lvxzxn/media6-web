import { useState, useEffect } from "react";

export function useHealth() {
  const [isMaintenance, setIsMaintenance] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const check_health = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/health`, {
          credentials: "include",
          cache: "no-store",
        });

        const data = await res.json();
        setIsMaintenance(data.status === "maintenance");
      } catch (err) {
        setIsMaintenance(false);
      } finally {
        setChecked(true);
      }
    };

    check_health();
  }, []);

  return { checked, isMaintenance };
}
