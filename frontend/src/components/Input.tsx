import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  hint?: string
}

export function Input({ label, hint, id, ...props }: Props) {
  return (
    <label className="field" htmlFor={id}>
      {label && <span className="field-label">{label}</span>}
      <input id={id} {...props} />
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  )
}
