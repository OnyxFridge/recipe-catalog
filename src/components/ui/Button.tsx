import type { ButtonHTMLAttributes } from 'react';
import { buttonBase, buttonVariants } from '../../config/theme';
import type { ButtonVariant } from '../../config/theme';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export default function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  return <button type={type} className={`${buttonBase} ${buttonVariants[variant]} ${className}`} {...rest} />;
}
