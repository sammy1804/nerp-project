import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import './Tag.css';

interface TagProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: 'neutral' | 'success' | 'warning' | 'error';
}

export function Tag({ className, variant = 'neutral', children, ...props }: TagProps) {
    return (
        <span
            className={cn(
                'nerp-tag',
                `nerp-tag--${variant}`,
                className
            )}
            {...props}
        >
            <span className="nerp-tag-dot" />
            {children}
        </span>
    );
}
