import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import './Button.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

export function Button({
    className,
    variant = 'primary',
    size = 'md',
    ...props
}: ButtonProps) {
    return (
        <button
            className={cn(
                'nerp-button',
                `nerp-button--${variant}`,
                `nerp-button--${size}`,
                className
            )}
            {...props}
        />
    );
}
