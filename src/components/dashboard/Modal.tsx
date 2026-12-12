import { X } from "lucide-react";
import type { ReactNode } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  closeOnOutsideClick?: boolean;
}

export default function Modal({ open, onClose, closeOnOutsideClick = true, children }: ModalProps) {
  return (
    <div
      className={`fixed z-50 inset-0 px-3 flex justify-center items-center transition-colors
      ${open ? "visible bg-black/30" : "invisible"}
      `}
      onClick={closeOnOutsideClick ? onClose : () => {}}
      onKeyDown={(e) => {
        if (e.key === "Escape" && closeOnOutsideClick) {
          onClose();
        }
      }}
      role="presentation"
    >
      <div
        className={`relative bg-white rounded-xl shadow p-4 sm:p-6 max-w-[95vw] max-h-[90vh] overflow-y-auto transition-all
        ${open ? "scale-100 opacity-100" : "scale-125 opacity-0"}
        `}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close modal"
          className="absolute top-2 right-2 p-1 rounded-lg text-gray-400 bg-white hover:text-gray-600"
          onClick={onClose}
        >
          <X size={24} />
        </button>
        {children}
      </div>
    </div>
  );
}
