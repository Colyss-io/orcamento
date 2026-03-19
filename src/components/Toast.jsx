import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  const isSuccess = type === 'success';

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl shadow-deep
                  border backdrop-blur-sm transition-all duration-300 max-w-sm
                  ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
                  ${isSuccess
                    ? 'bg-ink-900/95 border-ink-700 text-cream-50'
                    : 'bg-red-900/95 border-red-700 text-white'
                  }`}
    >
      {isSuccess
        ? <CheckCircle size={18} className="text-copper-400 flex-shrink-0" />
        : <XCircle size={18} className="text-red-400 flex-shrink-0" />
      }
      <span className="text-sm font-medium">{message}</span>
      <button
        onClick={() => { setVisible(false); setTimeout(onClose, 300); }}
        className="ml-2 opacity-50 hover:opacity-100 transition-opacity"
      >
        <X size={14} />
      </button>
    </div>
  );
}
