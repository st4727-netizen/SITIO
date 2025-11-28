import { useEffect } from "react";

export const useExitGuard = (onAttemptExit) => {
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      onAttemptExit();
      return "";
    };

    window.addEventListener("beforeunload", handler);

    return () => window.removeEventListener("beforeunload", handler);
  }, [onAttemptExit]);
};
