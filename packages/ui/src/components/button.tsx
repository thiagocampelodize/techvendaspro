import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

type ButtonProps = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>;

export function Button({ children, style, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      style={{
        border: 0,
        borderRadius: 999,
        background: 'linear-gradient(135deg, #80d8ff, #4ade80)',
        color: '#0b1623',
        fontWeight: 700,
        padding: '12px 18px',
        cursor: 'pointer',
        ...style
      }}
    >
      {children}
    </button>
  );
}
