import { ButtonHTMLAttributes, DetailedHTMLProps } from "react";

interface ButtonProps extends DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
  label: string;
}

export default function Button({ label, className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`rounded-2xl bg-amber-500 px-5 py-3 text-white font-semibold transition hover:bg-amber-600 ${className}`}
      {...props}
    >
      {label}
    </button>
  );
}
