import { useEffect, useState } from 'react'
import type { InterestSignup } from '../../lib/supabase'
import { AdminCard } from './AdminLayout'
import { deleteSignup, listSignups, signupsToCsv } from './api'

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })

export function SignupsPage() {
  const [rows, setRows] = useState<InterestSignup[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    listSignups()
      .then((data) => active && setRows(data))
      .catch((err: Error) => active && setError(err.message))
    return () => {
      active = false
    }
  }, [])

  async function onDelete(row: InterestSignup) {
    if (!window.confirm(`Remove ${row.name} (${row.email}) from the list?`)) return
    try {
      await deleteSignup(row.id)
      setRows((current) => current?.filter((r) => r.id !== row.id) ?? null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not remove that sign-up.')
    }
  }

  function onExport() {
    if (!rows) return
    const blob = new Blob([signupsToCsv(rows)], { type: 'text/csv;charset=utf-8' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `signups-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(link.href)
  }

  return (
    <AdminCard title="Notify-me sign-ups">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-ink/70">
          {rows ? `${rows.length} ${rows.length === 1 ? 'person' : 'people'}` : 'Loading…'}
        </p>
        <button
          type="button"
          onClick={onExport}
          disabled={!rows || rows.length === 0}
          className="bg-sage text-ink hover:bg-sage-dark hover:text-cream rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50"
        >
          Download CSV
        </button>
      </div>

      {error && (
        <p role="alert" className="mb-4 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      {rows && rows.length === 0 && <p>No sign-ups yet.</p>}

      {rows && rows.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-ink/60 border-cream-dark border-b">
              <tr>
                <th className="py-2 pr-4 font-semibold">Name</th>
                <th className="py-2 pr-4 font-semibold">Email</th>
                <th className="py-2 pr-4 font-semibold">Phone</th>
                <th className="py-2 pr-4 font-semibold">Message</th>
                <th className="py-2 pr-4 font-semibold">Signed up</th>
                <th className="py-2">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-cream-dark divide-y">
              {rows.map((row) => (
                <tr key={row.id} className="align-top">
                  <td className="py-2 pr-4 font-medium">{row.name}</td>
                  <td className="py-2 pr-4">
                    <a href={`mailto:${row.email}`} className="text-pine underline">
                      {row.email}
                    </a>
                  </td>
                  <td className="py-2 pr-4 whitespace-nowrap">{row.phone ?? '—'}</td>
                  <td className="max-w-xs py-2 pr-4 break-words">{row.message ?? '—'}</td>
                  <td className="py-2 pr-4 whitespace-nowrap">
                    {dateFormat.format(new Date(row.created_at))}
                  </td>
                  <td className="py-2">
                    <button
                      type="button"
                      onClick={() => void onDelete(row)}
                      className="text-sm font-medium text-red-700 hover:underline"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminCard>
  )
}
