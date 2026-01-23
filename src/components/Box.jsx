import { useState } from "react";

function Box({ children, title }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="glass-effect rounded-2xl overflow-hidden shadow-2xl animate-slide-up">
      {title && (
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h2 className="text-xl font-bold">{title}</h2>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
          >
            {isOpen ? "−" : "+"}
          </button>
        </div>
      )}
      {isOpen && <div className="p-4">{children}</div>}
    </div>
  );
}

export default Box;
