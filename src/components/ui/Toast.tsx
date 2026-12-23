interface ToastProps {
  message: string | null;
}

export default function Toast({ message }: ToastProps) {
  const visible = Boolean(message);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-7 left-1/2 z-[150] -translate-x-1/2 rounded-full bg-navy-900 px-5 py-3 text-center text-sm font-semibold text-white shadow-card transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      }`}
    >
      {message ?? ''}
    </div>
  );
}
