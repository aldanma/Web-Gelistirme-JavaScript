import { useEffect, useRef, useState } from 'react'
import { Bookmark, BookmarkCheck, Ellipsis, Heart, MessageCircle, Pencil, Send, Trash2, User } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Button, Card, ConfirmModal, Field, IconButton, Input, Modal, Textarea } from './ui'
import { cx } from '../utils/helpers'
import { timeAgo } from '../utils/helpers'

function PostMenu({ post, onEdit, onDelete }) {
  const { toggleSave } = useApp()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  const item = 'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-surface-3'
  return (
    <div className="relative" ref={ref}>
      <IconButton label="Seçenekler" onClick={() => setOpen((o) => !o)}>
        <Ellipsis size={18} />
      </IconButton>
      {open && (
        <div className="animate-fade-in absolute right-0 z-20 mt-1 w-44 rounded-xl border border-line bg-surface-2 p-1 shadow-xl">
          <button className={item} onClick={() => (toggleSave(post.id), setOpen(false))}>
            <Bookmark size={15} /> {post.saved ? 'Kayıttan çıkar' : 'Kaydet'}
          </button>
          {post.isMine && (
            <>
              <button className={item} onClick={() => (onEdit(), setOpen(false))}>
                <Pencil size={15} /> Düzenle
              </button>
              <button className={cx(item, 'text-red-400')} onClick={() => (onDelete(), setOpen(false))}>
                <Trash2 size={15} /> Sil
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}

function EditPostModal({ post, open, onClose }) {
  const { updatePost } = useApp()
  const [title, setTitle] = useState(post.title)
  const [body, setBody] = useState(post.body)
  const [tag, setTag] = useState(post.tag)

  const save = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    const cleanTag = tag.trim() ? (tag.trim().startsWith('#') ? tag.trim() : `#${tag.trim()}`) : post.tag
    updatePost(post.id, { title: title.trim(), body: body.trim(), tag: cleanTag.replace(/\s+/g, '') })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Paylaşımı düzenle">
      <form onSubmit={save} className="space-y-3">
        <Field label="Başlık">
          <Input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={90} required />
        </Field>
        <Field label="Etiket">
          <Input value={tag} onChange={(e) => setTag(e.target.value)} />
        </Field>
        <Field label="Metin">
          <Textarea rows={5} value={body} onChange={(e) => setBody(e.target.value)} maxLength={1200} />
        </Field>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Vazgeç
          </Button>
          <Button type="submit">Kaydet</Button>
        </div>
      </form>
    </Modal>
  )
}

function Comments({ post }) {
  const { addComment, deleteComment } = useApp()
  const [text, setText] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    addComment(post.id, text.trim())
    setText('')
  }

  return (
    <div className="mt-3 space-y-2 border-t border-line pt-3">
      {post.comments.map((c) => (
        <div key={c.id} className="group flex items-start gap-2 rounded-xl bg-surface-2 px-3 py-2">
          <div className="min-w-0 flex-1">
            <span className="text-xs font-extrabold">{c.author}</span>
            <span className="ml-2 text-[11px] text-faint">{timeAgo(c.createdAt)}</span>
            <p className="text-sm text-zinc-200">{c.text}</p>
          </div>
          {c.isMine && (
            <button
              aria-label="Yorumu sil"
              onClick={() => deleteComment(post.id, c.id)}
              className="text-faint opacity-0 transition group-hover:opacity-100 hover:text-red-400"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      ))}
      <form onSubmit={submit} className="flex items-center gap-2">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Yorum yaz…"
          className="py-2"
          maxLength={300}
        />
        <IconButton
          label="Gönder"
          type="submit"
          className="h-9 w-9 shrink-0 bg-lime/15 text-lime hover:bg-lime/25 hover:text-lime"
        >
          <Send size={15} />
        </IconButton>
      </form>
    </div>
  )
}

export default function PostCard({ post }) {
  const { toggleLike, toggleSave, deletePost, saveProgramFromPost } = useApp()
  const [editing, setEditing] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [showComments, setShowComments] = useState(false)

  return (
    <Card className="animate-fade-in p-4 sm:p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={cx(
              'grid h-10 w-10 place-items-center rounded-full',
              post.isMine
                ? 'bg-lime/15 text-lime'
                : post.type === 'workout'
                  ? 'bg-surface-3 text-zinc-300'
                  : 'bg-lime/10 text-lime',
            )}
          >
            <User size={17} />
          </div>
          <div>
            <div className="font-extrabold">{post.author.name}</div>
            <div className="text-sm text-muted">
              {post.author.level} · {timeAgo(post.createdAt)}
              {post.editedAt && ' · düzenlendi'}
            </div>
          </div>
        </div>
        <PostMenu post={post} onEdit={() => setEditing(true)} onDelete={() => setConfirming(true)} />
      </div>

      <div className="mt-2 text-xs font-bold text-lime">{post.tag}</div>
      <h3 className="mt-2 text-base font-extrabold">{post.title}</h3>
      {post.body && <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-zinc-200">{post.body}</p>}

      {post.type === 'workout' && post.exercises?.length > 0 && (
        <ul className="mt-3 space-y-2">
          {post.exercises.map((e) => (
            <li key={e.id} className="flex items-center justify-between rounded-lg bg-surface-2 px-3 py-2.5 text-sm">
              <span>{e.name}</span>
              <span className="font-bold text-lime">
                {e.sets} × {e.reps}
              </span>
            </li>
          ))}
        </ul>
      )}

      {post.type === 'nutrition' && post.nutrition && (
        <div className="mt-3 rounded-xl bg-surface-2 p-3">
          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              ['Kalori', post.nutrition.calories, 'kcal', 'text-lime'],
              ['Protein', post.nutrition.protein, 'g', 'text-protein'],
              ['Karb.', post.nutrition.carbs, 'g', 'text-carb'],
              ['Yağ', post.nutrition.fat, 'g', 'text-fat'],
            ].map(([label, val, unit, color]) => (
              <div key={label}>
                <div className={cx('text-base font-extrabold', color)}>
                  {Math.round(val)}
                  <span className="ml-0.5 text-[10px] text-muted">{unit}</span>
                </div>
                <div className="text-[11px] text-muted">{label}</div>
              </div>
            ))}
          </div>
          {post.nutrition.items?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {post.nutrition.items.map((i, idx) => (
                <span key={idx} className="rounded-full bg-surface-3 px-2.5 py-1 text-xs text-zinc-300">
                  {i}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-3 flex items-center justify-between text-sm text-muted">
        <div className="flex items-center gap-4">
          <button
            onClick={() => toggleLike(post.id)}
            className={cx(
              'flex items-center gap-1.5 transition hover:text-zinc-100',
              post.liked && 'text-red-400 hover:text-red-400',
            )}
            aria-pressed={post.liked}
            aria-label="Beğen"
          >
            <Heart size={15} fill={post.liked ? 'currentColor' : 'none'} /> {post.likes}
          </button>
          <button
            onClick={() => setShowComments((s) => !s)}
            className={cx('flex items-center gap-1.5 transition hover:text-zinc-100', showComments && 'text-zinc-100')}
            aria-label="Yorumlar"
          >
            <MessageCircle size={15} /> {post.comments.length}
          </button>
        </div>
        {post.type === 'workout' && !post.isMine ? (
          <button
            onClick={() => saveProgramFromPost(post)}
            className="flex items-center gap-1.5 text-xs font-bold text-lime hover:text-lime-dim"
          >
            <Bookmark size={14} /> Programı kaydet
          </button>
        ) : (
          <IconButton
            label={post.saved ? 'Kayıttan çıkar' : 'Kaydet'}
            onClick={() => toggleSave(post.id)}
            className={post.saved ? 'text-lime' : ''}
          >
            {post.saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
          </IconButton>
        )}
      </div>

      {showComments && <Comments post={post} />}

      {post.isMine && (
        <>
          {editing && <EditPostModal post={post} open onClose={() => setEditing(false)} />}
          <ConfirmModal
            open={confirming}
            onClose={() => setConfirming(false)}
            onConfirm={() => deletePost(post.id)}
            title="Paylaşımı sil"
            message="Bu paylaşım kalıcı olarak silinecek. Bu işlem geri alınamaz."
          />
        </>
      )}
    </Card>
  )
}
