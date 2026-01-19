type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'danger'
}

export function Button({ variant = 'primary', children, ...props }: Props) {
  const styles =
    variant === 'primary'
      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
      : 'bg-rose-600 hover:bg-rose-700 text-white'

  return (
    <button
      {...props}
      className={`px-4 py-2 rounded-lg transition font-medium ${styles}`}
    >
      {children}
    </button>
  )
}
