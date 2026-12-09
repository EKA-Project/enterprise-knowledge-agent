import { Copy, Mail } from "lucide-react";
import Modal from "../common/Modal/Modal";
import Button from "../common/Button/Button";
import useToast from "../../hooks/useToast.js";

export default function ContactHelpModal({ email, onClose }) {
  const toast = useToast();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast.success("Email address copied");
    } catch {
      toast.error("Could not copy the address. Select it and copy it by hand.");
    }
  };

  const sendEmail = () => {
    window.location.href = `mailto:${email}?subject=${encodeURIComponent("EKA support request")}`;
  };

  return (
    <Modal
      title="Contact Help"
      subtitle="Can’t find your answer? Write to the support team."
      size="sm"
      onClose={onClose}
      footer={(close) => (
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="light" size="sm" onClick={close}>
            Close
          </Button>
          <Button variant="light" size="sm" icon={Copy} onClick={copyEmail}>
            Copy address
          </Button>
          <Button variant="solid" size="sm" icon={Mail} iconChip onClick={sendEmail}>
            Email support
          </Button>
        </div>
      )}
    >
      <p className="text-[0.84rem] leading-relaxed text-(--text-secondary)">
        Include the page you were on and what you expected to happen. That helps us answer faster.
      </p>
      <p className="mt-3 rounded-xl border border-(--border-subtle) bg-(--bg-surface-subtle) px-3 py-2.5 font-mono text-[0.8rem] font-semibold text-(--text-primary)">
        {email}
      </p>
    </Modal>
  );
}