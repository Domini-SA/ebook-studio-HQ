import { useId, type InputHTMLAttributes, type Ref } from 'react';

import { cn } from '../cn';
import { AlertIcon } from './Icons';

/*
 * Field (07): campo de texto. Surface=Light no checkout e na biblioteca; Surface=Cobalt no /access. Caixa branca,
 * foco com traço de 2 px (cobalto no claro, tinta no cobalto). Erro com ícone + texto ligado por
 * aria-describedby, nunca só a borda vermelha.
 */
export function Field({
  label,
  hint,
  error,
  surface = 'light',
  className,
  inputRef,
  ...input
}: {
  label: string;
  hint?: string;
  error?: string;
  surface?: 'light' | 'cobalt';
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  const onCobalt = surface === 'cobalt';
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-body-s font-semibold">
        {label}
      </label>
      <input
        id={id}
        ref={inputRef}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'mt-2 block min-h-[3.25rem] w-full rounded-none border bg-surface px-4 text-body-m text-ink transition-colors duration-(--motion-duration-fast) placeholder:text-text-soft read-only:bg-disabled-light read-only:text-disabled-text focus-visible:border-2 focus-visible:outline-none',
          onCobalt ? 'border-surface focus-visible:border-ink' : 'border-border-strong focus-visible:border-accent',
          error && 'border-2 border-error',
        )}
        {...input}
      />
      {error ? (
        <p
          id={`${id}-err`}
          className={cn('mt-2 flex items-start gap-1.5 text-body-s', onCobalt ? 'text-error-on-bg' : 'text-error')}
        >
          <AlertIcon className="mt-0.5 size-4" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className={cn('mt-2 text-body-s', onCobalt ? 'text-text-soft-on-bg' : 'text-text-soft')}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}
