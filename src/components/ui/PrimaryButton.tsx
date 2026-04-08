import type { ButtonHTMLAttributes } from "react";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
};

export function PrimaryButton({
  label,
  className,
  disabled,
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={`primary-button ${className ?? ""}`.trim()}
      {...props}
    >
      <span>{label}</span>
    </button>
  );
}
