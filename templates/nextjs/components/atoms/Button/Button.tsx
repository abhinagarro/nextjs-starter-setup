import styles from './Button.module.scss';
import { ButtonProps } from './Button.types';

export const Button = ({
  label,
  onClick,
  variant = 'primary',
}: ButtonProps) => {
  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
};