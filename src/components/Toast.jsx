import { useEffect } from 'react';
import { CheckCircle, XCircle, Info, AlertCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const icons = {
  success: <CheckCircle className="w-5 h-5 text-green-500" />,
  error: <XCircle className="w-5 h-5 text-red-500" />,
  info: <Info className="w-5 h-5 text-blue-500" />,
  warning: <AlertCircle className="w-5 h-5 text-amber-500" />,
};

const borders = {
  success: 'border-l-green-500',
  error: 'border-l-red-500',
  info: 'border-l-blue-500',
  warning: 'border-l-amber-500',
};

export default function Toast() {
  const { toast } = useApp();

  if (!toast) return null;

  return (
    <div className={`fixed bottom-6 right-6 z-[100] flex items-center gap-3 bg-white rounded-2xl shadow-2xl px-5 py-4 border-l-4 ${borders[toast.type || 'success']} animate-slide-up max-w-sm`}>
      {icons[toast.type || 'success']}
      <p className="text-sm font-semibold text-gray-800 flex-1">{toast.message}</p>
    </div>
  );
}
