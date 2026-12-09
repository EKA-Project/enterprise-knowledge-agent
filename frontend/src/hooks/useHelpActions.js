import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import useUpload from "./useUpload.js";
import useToast from "./useToast.js";
import useAppearance from "./useAppearance.js";
import { applyTheme } from "../appearance/theme";

// Turns a help action id into real behaviour. Ids:
//   "navigate:/path"   go to a page
//   "openUpload"       open the upload modal (Admins and Managers only)
//   "theme:<themeId>"  apply a theme
function splitAction(id) {
  const index = id.indexOf(":");
  return index < 0 ? [id, ""] : [id.slice(0, index), id.slice(index + 1)];
}

export default function useHelpActions() {
  const navigate = useNavigate();
  const { openUpload, canUpload } = useUpload();
  const toast = useToast();
  const appearance = useAppearance();
  // useAppearance documents `[appearance, update]`; also accept an object with update().
  const update = Array.isArray(appearance)
    ? appearance[1]
    : (appearance?.update ?? appearance?.updateAppearance);

  const isActionDisabled = useCallback(
    (action) => action.id === "openUpload" && !canUpload,
    [canUpload],
  );

  const runAction = useCallback(
    (action) => {
      if (!action || isActionDisabled(action)) return;
      const [kind, value] = splitAction(action.id);

      if (kind === "navigate") {
        navigate(value);
      } else if (kind === "openUpload") {
        openUpload();
      } else if (kind === "theme") {
        if (typeof update === "function") update({ theme: value });
        else applyTheme(value); // fallback: applies but does not save
        toast.success(`Theme changed to ${action.label}`);
      }
    },
    [isActionDisabled, navigate, openUpload, toast, update],
  );

  return { runAction, isActionDisabled };
}