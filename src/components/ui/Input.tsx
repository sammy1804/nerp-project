import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import './Input.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, icon, ...props }, ref) => {
        return (
            <div className={cn('nerp-input-wrapper', className)}>
                {icon && <div className="nerp-input-icon">{icon}</div>}
                <input
                    className={cn('nerp-input', icon && 'nerp-input--with-icon')}
                    ref={ref}
                    {...props}
                />
            </div>
        );
    }
);
Input.displayName = 'Input';
