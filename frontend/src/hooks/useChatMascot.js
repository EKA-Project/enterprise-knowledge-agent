import { useCallback, useEffect, useRef, useState } from "react";

// How long each momentary reaction stays before the mascot goes back to idle.
// To add a reaction later: add one line here, then call trigger("name") where it happens.
const REACTION_HOLD_MS = {
  happy: 2800,
  sad: 3500,
  copied: 2200,
};

// Maps Ask EKA chat status to a mascot state.
//   isLoading: true while waiting for an answer
//   error:     the useChat error object (kind "send" means the question failed)
// Returns:
//   state:       the mascot state name to pass to <Mascot state={...}>
//   replayKey:   pass to <Mascot replayKey={...}> so repeat reactions play again
//   trigger:     trigger("copied") plays a momentary reaction from any event
export default function useChatMascot({ isLoading, error }) {
  // The reaction playing now, e.g. { name: "happy", key: 3 }, or null.
  // key increases on every trigger, so the same reaction twice still replays.
  const [moment, setMoment] = useState(null);
  const keyCounter = useRef(0);
  const wasLoading = useRef(false);

  const trigger = useCallback((name) => {
    keyCounter.current += 1;
    setMoment({ name, key: keyCounter.current });
  }, []);

  // End the current reaction after its hold time. If a new reaction replaces it,
  // the cleanup cancels this timer so the new one gets its full duration.
  useEffect(() => {
    if (!moment) return undefined;
    const id = setTimeout(() => setMoment(null), REACTION_HOLD_MS[moment.name]);
    return () => clearTimeout(id);
  }, [moment]);

  // When a loading cycle ends, react with "sad" for a failed send, otherwise "happy".
  useEffect(() => {
    if (wasLoading.current && !isLoading) {
      trigger(error?.kind === "send" ? "sad" : "happy");
    }
    wasLoading.current = isLoading;
  }, [isLoading, error, trigger]);

  return {
    // Waiting always wins over a reaction that is still playing
    state: isLoading ? "thinking" : (moment?.name ?? "idle"),
    replayKey: moment?.key ?? 0,
    trigger,
  };
}