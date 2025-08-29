import * as React from 'react';

import {cn} from '@/lib/utils';

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<'textarea'>>(
  ({className, ...props}, ref) => {
    return (
      <textarea
        className={cn(
          'oca-flex oca-min-h-[80px] oca-w-full oca-rounded-md oca-border oca-border-input oca-bg-background oca-px-3 oca-py-2 oca-text-base oca-ring-offset-background placeholder:oca-text-muted-foreground focus-visible:oca-outline-none focus-visible:oca-ring-2 focus-visible:oca-ring-ring focus-visible:oca-ring-offset-2 disabled:oca-cursor-not-allowed disabled:oca-opacity-50 md:oca-text-sm',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export {Textarea};
