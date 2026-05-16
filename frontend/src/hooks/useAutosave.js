import { useEffect, useRef, useState } from "react";

export const useAutosave = ({ value, onSave, delay = 900, enabled = true }) => {
  const [status, setStatus] = useState("idle");
  const firstRun = useRef(true);

  useEffect(() => {
    if (!enabled) return undefined;
    if (firstRun.current) {
      firstRun.current = false;
      return undefined;
    }

    setStatus("pending");
    const timer = window.setTimeout(async () => {
      try {
        setStatus("saving");
        await onSave(value);
        setStatus("saved");
      } catch {
        setStatus("error");
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [value, onSave, delay, enabled]);

  return status;
};
