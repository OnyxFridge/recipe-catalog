import { Link } from 'react-router-dom';
import type { LinkProps } from 'react-router-dom';
import { buttonBase, buttonVariants } from '../../config/theme';
import type { ButtonVariant } from '../../config/theme';

interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant;
}

export default function ButtonLink({ variant = 'primary', className = '', ...rest }: ButtonLinkProps) {
  return <Link className={`${buttonBase} ${buttonVariants[variant]} ${className}`} {...rest} />;
}
