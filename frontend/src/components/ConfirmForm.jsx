import { X } from "lucide-react";

export function ConfirmForm({ text, yes, no, cfRef, color }) {
  return (
    <dialog ref={cfRef}>
      <form method="dialog">
        <div className="form-header">
          <p style={{color: color}}>Confirmation</p>
          <button type="button" onClick={no}>
            <X />
          </button>
        </div>

        <p>{text}</p>

        <div className="flex-box edit-btn-box">
          <button type="submit" className="cf-btn" onClick={yes}>
            Yes, delete
          </button>
          <button type="button" className="cf-btn trash" onClick={no}>
            Cancel
          </button>
        </div>
      </form>
    </dialog>
  );
}
