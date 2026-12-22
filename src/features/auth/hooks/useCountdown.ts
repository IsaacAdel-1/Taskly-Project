import { useEffect, useState } from "react";
import { getCookie } from "../utils/getFromCookies";

export default function useCountdown({
  cookieName = "endTime",
}: { cookieName?: string } = {}) {
  const [secondsBeforeResend, setSecondsBeforeResend] = useState(
    Math.ceil((parseInt(getCookie(cookieName) ?? "0") - Date.now()) / 1000),
  );

  useEffect(() => {
    if (secondsBeforeResend <= 0) return;
    const id = setInterval(() => {
      setSecondsBeforeResend((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [secondsBeforeResend]);

  const start = (seconds: number) => {
    setSecondsBeforeResend(seconds);
    const now = Date.now();
    document.cookie = `${cookieName}=${now + seconds * 1000}; max-age=${seconds}; path=/`;
  };
  const minutes = String(Math.floor(secondsBeforeResend / 60)).padStart(2, "0");
  const seconds = String(secondsBeforeResend % 60).padStart(2, "0");
  return { secondsBeforeResend, start, minutes, seconds };
}
