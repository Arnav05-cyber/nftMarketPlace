import { useEffect } from "react";

export default function Notification({ message, type = "info", onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: "✅",
    error: "❌",
    warning: "⚠️",
    info: "ℹ️",
  };

  const colors = {
    success: "from-green-500 to-emerald-500",
    error: "from-red-500 to-pink-500",
    warning: "from-yellow-500 to-orange-500",
    info: "from-blue-500 to-cyan-500",
  };

  return (
    <div className="fixed top-20 right-4 z-50 animate-slide-in">
      <div
        className={`bg-gradient-to-r ${colors[type]} text-white px-6 py-4 rounded-lg shadow-2xl max-w-md flex items-start gap-3`}
      >
        <span className="text-2xl">{icons[type]}</span>
        <div className="flex-1">
          <p className="font-semibold">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:text-gray-200 font-bold text-xl"
        >
          ×
        </button>
      </div>
    </div>
  );
}
