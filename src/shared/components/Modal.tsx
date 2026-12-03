import type React from "react";

interface ModalProps {
  isDialogOpen: boolean;
  setIsDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
  children: React.ReactNode;
}

export default function Modal({
  isDialogOpen,
  setIsDialogOpen,
  children,
}: ModalProps) {
  return (
    <div
      className={`fixed inset-0 z-10 bg-white/50 ${!isDialogOpen && "hidden"}`}
      onClick={() => setIsDialogOpen(false)}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-1/2"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
