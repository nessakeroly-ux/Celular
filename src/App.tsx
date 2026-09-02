import { useEffect, useMemo, useState } from 'react'
import './App.css'

type Contact = {
  id: string
  name: string
  phone: string
  favorite: boolean
}

const STORAGE_KEY = 'celular.contacts.v1'

const SEED_CONTACTS: Contact[] = [
  { id: 'seed-1', name: 'Ana Souza', phone: '11 91234-5678', favorite: true },
  { id: 'seed-2', name: 'Bruno Lima', phone: '21 99876-5432', favorite: false },
  { id: 'seed-3', name: 'Carla Nunes', phone: '31 98765-1234', favorite: false },
]

function loadContacts(): Contact[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return SEED_CONTACTS
    const parsed = JSON.parse(raw) as Contact[]
    if (!Array.isArray(parsed)) return SEED_CONTACTS
    return parsed
  } catch {
    return SEED_CONTACTS
  }
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function App() {
  const [contacts, setContacts] = useState<Contact[]>(loadContacts)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [query, setQuery] = useState('')
  const [banner, setBanner] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts))
  }, [contacts])

  useEffect(() => {
    if (!banner) return
    const t = setTimeout(() => setBanner(null), 2500)
    return () => clearTimeout(t)
  }, [banner])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = q
      ? contacts.filter(
          (c) =>
            c.name.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q),
        )
      : contacts
    return [...filtered].sort((a, b) => {
      if (a.favorite !== b.favorite) return a.favorite ? -1 : 1
      return a.name.localeCompare(b.name)
    })
  }, [contacts, query])

  function addContact(e: React.FormEvent) {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedPhone = phone.trim()
    if (!trimmedName || !trimmedPhone) return
    const contact: Contact = {
      id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      phone: trimmedPhone,
      favorite: false,
    }
    setContacts((prev) => [contact, ...prev])
    setName('')
    setPhone('')
    setBanner(`Contato "${trimmedName}" adicionado`)
  }

  function removeContact(id: string) {
    setContacts((prev) => prev.filter((c) => c.id !== id))
  }

  function toggleFavorite(id: string) {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, favorite: !c.favorite } : c)),
    )
  }

  function call(contact: Contact) {
    setBanner(`Ligando para ${contact.name}…`)
  }

  return (
    <div className="app-shell">
      <div className="phone">
        <div className="status-bar">
          <span>9:41</span>
          <span className="status-icons" aria-hidden="true">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
          </span>
        </div>

        <header className="header">
          <h1>Contatos</h1>
          <p className="subtitle">
            {contacts.length} {contacts.length === 1 ? 'contato' : 'contatos'}
          </p>
        </header>

        {banner && (
          <div className="banner" role="status">
            {banner}
          </div>
        )}

        <div className="search">
          <input
            type="search"
            placeholder="Buscar por nome ou número"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Buscar contatos"
          />
        </div>

        <form className="add-form" onSubmit={addContact}>
          <input
            type="text"
            placeholder="Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Nome do contato"
          />
          <input
            type="tel"
            placeholder="Telefone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-label="Telefone do contato"
          />
          <button type="submit" className="add-btn" disabled={!name.trim() || !phone.trim()}>
            Adicionar
          </button>
        </form>

        <ul className="contact-list">
          {visible.length === 0 && (
            <li className="empty">Nenhum contato encontrado.</li>
          )}
          {visible.map((c) => (
            <li key={c.id} className="contact">
              <span className="avatar" aria-hidden="true">
                {initials(c.name)}
              </span>
              <span className="contact-info">
                <span className="contact-name">{c.name}</span>
                <span className="contact-phone">{c.phone}</span>
              </span>
              <span className="actions">
                <button
                  type="button"
                  className={`icon-btn star ${c.favorite ? 'active' : ''}`}
                  onClick={() => toggleFavorite(c.id)}
                  aria-label={c.favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                  title="Favorito"
                >
                  {c.favorite ? '★' : '☆'}
                </button>
                <button
                  type="button"
                  className="icon-btn call"
                  onClick={() => call(c)}
                  aria-label={`Ligar para ${c.name}`}
                  title="Ligar"
                >
                  ☎
                </button>
                <button
                  type="button"
                  className="icon-btn delete"
                  onClick={() => removeContact(c.id)}
                  aria-label={`Excluir ${c.name}`}
                  title="Excluir"
                >
                  ✕
                </button>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
