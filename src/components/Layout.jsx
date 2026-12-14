import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Bell, Bookmark, Dumbbell, House, Route, Search, User, Utensils, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { IconButton } from './ui'
import { cx } from '../utils/helpers'
import { initials } from '../utils/helpers'

const NAV = [
  { to: '/', label: 'Keşfet', icon: House, end: true },
  { to: '/yolculugum', label: 'Yolculuğum', icon: Route },
  { to: '/antrenman', label: 'Antrenman', icon: Dumbbell },
  { to: '/beslenme', label: 'Beslenme', icon: Utensils },
  { to: '/kayitlar', label: 'Kayıtlar', icon: Bookmark },
  { to: '/profil', label: 'Profil', icon: User },
]

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-lime">
      <Dumbbell size={22} strokeWidth={2.4} />
      <span className="text-xl font-extrabold tracking-tight">
        FitJourney<span className="text-zinc-100">.</span>
      </span>
    </Link>
  )
}

const NOTIFICATIONS = [
  { id: 1, text: 'Selin K. yeni bir paylaşım yaptı.', time: '2 saat önce' },
  { id: 2, text: 'Arda Y. yeni bir antrenman programı paylaştı.', time: '4 saat önce' },
  { id: 3, text: 'Bugünkü protein hedefine yaklaşıyorsun!', time: 'Bugün' },
]

function SearchBox() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [open, setOpen] = useState(Boolean(params.get('q')))
  const [value, setValue] = useState(params.get('q') ?? '')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const submit = (v) => {
    const q = v.trim()
    navigate(q ? `/?q=${encodeURIComponent(q)}` : '/')
  }

  if (!open)
    return (
      <IconButton label="Ara" onClick={() => setOpen(true)}>
        <Search size={17} />
      </IconButton>
    )

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        submit(value)
      }}
      className="flex items-center gap-1 rounded-full border border-line bg-surface px-3"
    >
      <Search size={15} className="text-muted" />
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => {
          setValue(e.target.value)
          submit(e.target.value)
        }}
        placeholder="Paylaşımlarda ara…"
        className="w-36 bg-transparent py-1.5 text-sm outline-none placeholder:text-faint sm:w-56"
      />
      <button
        type="button"
        aria-label="Aramayı kapat"
        onClick={() => {
          setValue('')
          setOpen(false)
          if (params.get('q')) navigate('/')
        }}
        className="text-muted hover:text-zinc-100"
      >
        <X size={15} />
      </button>
    </form>
  )
}

function Notifications() {
  const [open, setOpen] = useState(false)
  const [unread, setUnread] = useState(true)
  const ref = useRef(null)

  useEffect(() => {
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <IconButton
        label="Bildirimler"
        onClick={() => {
          setOpen((o) => !o)
          setUnread(false)
        }}
      >
        <Bell size={17} />
        {unread && <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-lime" />}
      </IconButton>
      {open && (
        <div className="animate-fade-in absolute right-0 z-40 mt-2 w-72 rounded-2xl border border-line bg-surface p-2 shadow-2xl">
          <div className="px-3 py-2 text-sm font-extrabold">Bildirimler</div>
          {NOTIFICATIONS.map((n) => (
            <div key={n.id} className="rounded-xl px-3 py-2 hover:bg-surface-2">
              <p className="text-sm">{n.text}</p>
              <p className="text-xs text-faint">{n.time}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Layout() {
  const { profile, toast } = useApp()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 sm:px-6">
      {/* Üst bar */}
      <header className="sticky top-0 z-30 -mx-4 flex h-16 items-center justify-between border-b border-line bg-bg/90 px-4 backdrop-blur sm:-mx-6 sm:px-6">
        <Logo />
        <div className="flex items-center gap-1">
          <SearchBox />
          <Notifications />
          <Link
            to="/profil"
            aria-label="Profil"
            className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-lime/15 text-sm font-extrabold text-lime ring-1 ring-lime/40 transition hover:bg-lime/25"
          >
            {initials(profile.name)}
          </Link>
        </div>
      </header>

      <div className="flex gap-8 pt-6 pb-24 md:pb-10">
        {/* Masaüstü yan menü */}
        <aside className="sticky top-22 hidden h-fit w-44 shrink-0 md:block">
          <nav className="space-y-1">
            {NAV.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cx(
                    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
                    isActive ? 'text-lime' : 'text-zinc-300 hover:bg-surface hover:text-zinc-100',
                  )
                }
              >
                <Icon size={17} />
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>

      {/* Mobil alt menü */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-line bg-bg/95 py-2 backdrop-blur md:hidden">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cx(
                'flex flex-col items-center gap-0.5 px-2 text-[10px] font-semibold',
                isActive ? 'text-lime' : 'text-muted',
              )
            }
          >
            <Icon size={19} />
            {label}
          </NavLink>
        ))}
      </nav>

      {toast && (
        <div
          key={toast.id}
          role="status"
          className="animate-fade-in fixed bottom-20 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-lime/30 bg-surface-2 px-4 py-2 text-sm font-semibold shadow-2xl md:bottom-6"
        >
          {toast.message}
        </div>
      )}
    </div>
  )
}
