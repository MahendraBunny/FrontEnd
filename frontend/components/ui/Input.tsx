interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
}
export function Input({
  className = '',
  label,
  error,
  icon,
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          className={`
            w-full bg-[#111827] border border-white/10 text-white placeholder-gray-500
            focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:shadow-glow
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-all duration-300 ease-out
            rounded-lg
            px-4 py-2.5
            text-sm
            ${icon ? 'pl-10' : ''}
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
            ${className}
          `}
          {...props}
        />
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}
