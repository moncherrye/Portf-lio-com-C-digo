import type { ButtonHTMLAttributes, HTMLAttributes } from 'react';
type Props = (ButtonHTMLAttributes<HTMLButtonElement> & { onClick: NonNullable<ButtonHTMLAttributes<HTMLButtonElement>['onClick']> }) | (HTMLAttributes<HTMLElement> & { onClick?: undefined });
export default function Card({ className = '', ...props }: Props) {
  const classes = `block w-full overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--surface)] text-left text-[var(--text)] ${className}`;
  if (props.onClick) return <button type="button" className={`${classes} cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--text)]`} {...props as ButtonHTMLAttributes<HTMLButtonElement>} />;
  return <article className={classes} {...props as HTMLAttributes<HTMLElement>} />;
}
