const styles = {
  primary: 'bg-brand-600 text-white hover:bg-brand-900',
  ghost: 'border border-slate-300 text-slate-800 hover:bg-slate-50',
}

export default function Button({ variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ${styles[variant]} ${className}`}
      {...props}
    />
  )
}
