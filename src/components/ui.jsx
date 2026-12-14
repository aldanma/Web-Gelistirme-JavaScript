import { useEffect } from 'react'
import { X } from 'lucide-react'
import { cx, initials } from '../utils/helpers'

export function Card({ className, children, ...rest }) {
  return (
    <div className={cx('rounded-2xl border border-line bg-surface', className)} {...rest}>
      {children}
    </div>
  )
}

const BUTTON_VARIANTS = {
  primary: 'bg-lime text-bg hover:bg-lime-dim font-bold',
  secondary: 'bg-surface-2 text-zinc-100 hover:bg-surface-3 border border-line',
  ghost: 'text-muted hover:text-zinc-100 hover:bg-surface-2',
  danger: 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20',
}

export function Button({ variant = 'primary', size = 'md', className, children, ...rest }) {
  return (
    <button
      type="button"
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-40',
        size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2.5 text-sm',
        BUTTON_VARIANTS[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

export function IconButton({ label, className, children, ...rest }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cx(
        'grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-zinc-100',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

const fieldBase =
  'w-full rounded-full border border-line bg-bg/60 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-faint outline-none transition focus:border-lime/60 focus:ring-2 focus:ring-lime/15'

export function Field({ label, children, className }) {
  return (
    <label className={cx('block', className)}>
      {label && <span className="mb-1.5 block text-xs font-bold text-zinc-300">{label}</span>}
      {children}
    </label>
  )
}

export function Input({ className, ...rest }) {
  return <input className={cx(fieldBase, className)} {...rest} />
}

export function Textarea({ className, ...rest }) {
  return <textarea className={cx(fieldBase, 'resize-none rounded-2xl', className)} {...rest} />
}

export function Select({ className, children, ...rest }) {
  return (
    <select className={cx(fieldBase, 'appearance-none bg-surface-2', className)} {...rest}>
      {children}
    </select>
  )
}

export function Avatar({ name, mine, size = 'md' }) {
  const s = size === 'lg' ? 'h-16 w-16 text-2xl' : size === 'sm' ? 'h-7 w-7 text-xs' : 'h-10 w-10 text-sm'
  return (
    <div
      className={cx(
        'grid shrink-0 place-items-center rounded-full font-extrabold',
        s,
        mine ? 'bg-lime/15 text-lime ring-1 ring-lime/40' : 'bg-surface-3 text-zinc-300',
      )}
    >
      {initials(name)}
    </div>
  )
}

export function Modal({ open, onClose, title, children, wide }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(e) => e.stopPropagation()}
        className={cx(
          'animate-fade-in max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border border-line bg-surface p-5 sm:rounded-3xl',
          wide ? 'sm:max-w-2xl' : 'sm:max-w-lg',
        )}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold">{title}</h2>
          <IconButton label="Kapat" onClick={onClose}>
            <X size={18} />
          </IconButton>
        </div>
        {children}
      </div>
    </div>
  )
}

export function ConfirmModal({ open, onClose, onConfirm, title = 'Emin misin?', message, confirmText = 'Sil' }) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-muted">{message}</p>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          Vazgeç
        </Button>
        <Button
          variant="danger"
          onClick={() => {
            onConfirm()
            onClose()
          }}
        >
          {confirmText}
        </Button>
      </div>
    </Modal>
  )
}

export function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <Card className="flex flex-col items-center px-6 py-12 text-center">
      {Icon && (
        <div className="mb-3 grid h-12 w-12 place-items-center rounded-full bg-lime/10 text-lime">
          <Icon size={22} />
        </div>
      )}
      <h3 className="font-extrabold">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>}
      {action && <div className="mt-4">{action}</div>}
    </Card>
  )
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-xl font-extrabold">{title}</h1>
        {subtitle && <p className="mt-1.5 text-sm text-zinc-300">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function StatTile({ label, value, unit, icon: Icon, hint }) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between text-xs font-bold text-muted">
        {label}
        {Icon && <Icon size={15} className="text-lime" />}
      </div>
      <div className="mt-2 text-2xl font-extrabold">
        {value}
        {unit && <span className="ml-1 text-sm font-bold text-muted">{unit}</span>}
      </div>
      {hint && <div className="mt-1 text-xs text-faint">{hint}</div>}
    </Card>
  )
}
