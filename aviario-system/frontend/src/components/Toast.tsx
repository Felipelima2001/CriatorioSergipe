interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
}

function Toast({ message, type = 'info' }: ToastProps) {
  const color = type === 'success' ? 'bg-emerald-500' : type === 'error' ? 'bg-rose-500' : 'bg-slate-600';

  return (
    <div className={`rounded-3xl px-5 py-3 text-sm text-white shadow-soft ${color}`}>
      {message}
    </div>
  );
}

export default Toast;
