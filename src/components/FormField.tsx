import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'

const controlClass =
  'bg-cream text-ink w-full rounded-lg border border-transparent px-3 py-2 text-base outline-none transition-colors focus:border-pine aria-[invalid=true]:border-red-700'

interface BaseProps {
  label: string
  error?: string
  hint?: string
}

type InputFieldProps = BaseProps & InputHTMLAttributes<HTMLInputElement> & { multiline?: false }
type TextareaFieldProps = BaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & { multiline: true }

/** Labeled input or textarea with accessible error and hint wiring. */
export function FormField(props: InputFieldProps | TextareaFieldProps) {
  const id = useId()
  const { label, error, hint } = props
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ')
  const shared = {
    id,
    className: controlClass,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy || undefined,
  }

  let control
  if (props.multiline) {
    const { label: _l, error: _e, hint: _h, multiline: _m, ...rest } = props
    control = <textarea rows={4} {...rest} {...shared} />
  } else {
    const { label: _l, error: _e, hint: _h, multiline: _m, ...rest } = props
    control = <input {...rest} {...shared} />
  }

  return (
    <div className="space-y-1 text-left">
      <label htmlFor={id} className="text-ink block text-sm font-semibold">
        {label}
      </label>
      {control}
      {hint && (
        <p id={`${id}-hint`} className="text-ink/60 text-sm">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
