"use client";

interface AlertProps {
  message: string;
  type?: "success" | "error" | "warning" | "info";
  onClose: () => void;
}

export default function AlertModal({
  message,
  type = "info",
  onClose,
}: AlertProps) {
  const colors = {
    success: "bg-green-500",
    error: "bg-red-500",
    warning: "bg-yellow-500",
    info: "bg-blue-500",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      {/* Modal Box */}
      <div className="bg-white rounded-2xl shadow-xl w-[320px] p-6 text-center animate-scaleIn">
        
        {/* Title */}
        <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center text-white ${colors[type]}`}>
          !
        </div>

        {/* Message */}
        <p className="text-gray-800 text-sm mb-5">{message}</p>

        {/* Button */}
        <button
          onClick={onClose}
          className="bg-primary text-white px-4 py-2 rounded-lg w-full"
        >
          OK
        </button>
      </div>
    </div>
  );
}