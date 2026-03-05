import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import './Card.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    interactive?: boolean;
}

export function Card({ className, interactive, ...props }: CardProps) {
    return (
        <div
            className={cn(
                'nerp-card',
                interactive && 'nerp-card--interactive',
                className
            )}
            {...props}
        />
    );
}
