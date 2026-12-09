import { ArrowRight } from "lucide-react";
import Button from "../../common/Button/Button";
import { UPLOAD_DISABLED_TITLE } from "../../../config/helpContent";

// Buttons under a bot answer. "theme:" actions render as small chips, the rest as buttons.
export default function BotActions({ actions = [], onRun, isDisabled }) {
  if (actions.length === 0) return null;
  const chips = actions.filter((a) => a.id.startsWith("theme:"));
  const buttons = actions.filter((a) => !a.id.startsWith("theme:"));

  return (
    <div className="flex flex-wrap items-center gap-2">
      {buttons.map((action) => {
        const disabled = isDisabled(action);
        return (
          <Button
            key={action.id}
            variant={action.primary ? "solid" : "light"}
            size="sm"
            disabled={disabled}
            title={disabled ? UPLOAD_DISABLED_TITLE : undefined}
            onClick={() => onRun(action)}
          >
            {action.label}
            {action.primary && <ArrowRight size={13} aria-hidden="true" />}
          </Button>
        );
      })}
      {chips.map((action) => (
        <Button key={action.id} variant="light" size="xs" onClick={() => onRun(action)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}