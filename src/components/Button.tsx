import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode }
export function Button({ children, className = '', ...rest }: Props) {
  return (
    <button
      className={`px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 active:scale-[.99] ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
