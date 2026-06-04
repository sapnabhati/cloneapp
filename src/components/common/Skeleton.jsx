import React from 'react';
import { cn } from '../../utils/cn';

const Skeleton = ({ className, variant = 'rectangular' }) => {
    const baseClass = "animate-pulse bg-white/10";

    const variants = {
        rectangular: "rounded-xl",
        circular: "rounded-full",
        text: "rounded h-4",
    };

    return (
        <div className={cn(baseClass, variants[variant], className)} />
    );
};

export default Skeleton;
