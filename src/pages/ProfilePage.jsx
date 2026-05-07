import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useWorkouts } from '../hooks/useWorkouts'
import { CheckCircle } from 'lucide-react'

export default function ProfilePage() {
  const { user, updateProfile } = useAuth()
  const { workouts } = useWorkouts()

  const [form, setForm] = useState({
    fullName: user?.user_metadata?.full_name || '',
  })
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    const { error } = await updateProfile({ full_name: form.fullName })
    if (error) setError(error.message)
    else {
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    }
    setSaving(false)
  }

  const totalExercises = workouts.reduce((acc, w) => acc + (w.exercises?.length || 0), 0)
  const totalSets = workouts.reduce(
    (acc, w) => acc + (w.exercises?.reduce((a, ex) => a + (ex.sets || 0), 0) || 0),
    0
  )

  return (
    <div className="max-w-xl space-y-8 animate-slide-up">
      <h1 className="page-title">PERFIL</h1>

      {/* Stats card */}
      <div className="card p-5 grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="font-display text-4xl text-acid">{workouts.length}</p>
          <p className="text-xs text-iron-400 uppercase tracking-widest mt-1">Entrenos</p>
        </div>
        <div>
          <p className="font-display text-4xl text-white">{totalExercises}</p>
          <p className="text-xs text-iron-400 uppercase tracking-widest mt-1">Ejercicios</p>
        </div>
        <div>
          <p className="font-display text-4xl text-white">{totalSets}</p>
          <p className="text-xs text-iron-400 uppercase tracking-widest mt-1">Series totales</p>
        </div>
      </div>

      {/* Edit form */}
      <div className="card p-5">
        <h2 className="text-xs text-iron-300 uppercase tracking-widest mb-4">Datos personales</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Email</label>
            <input
              type="email"
              value={user?.email || ''}
              className="input-field opacity-50 cursor-not-allowed"
              disabled
            />
            <p className="text-xs text-iron-500 mt-1">El email no puede modificarse.</p>
          </div>

          <div>
            <label className="label">Nombre completo</label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="input-field"
              placeholder="Tu nombre"
            />
          </div>

          {error && (
            <p className="text-danger text-xs border border-danger/30 bg-danger/5 px-3 py-2">
              {error}
            </p>
          )}

          {success && (
            <p className="text-acid text-xs border border-acid/30 bg-acid/5 px-3 py-2 flex items-center gap-2">
              <CheckCircle size={14} />
              Perfil actualizado correctamente.
            </p>
          )}

          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Guardando...' : 'Guardar cambios'}
          </button>
        </form>
      </div>

      {/* Account info */}
      <div className="card p-5">
        <h2 className="text-xs text-iron-300 uppercase tracking-widest mb-3">Cuenta</h2>
        <div className="space-y-2 text-xs text-iron-400">
          <p>
            <span className="text-iron-500">UID: </span>
            <span className="font-mono">{user?.id?.slice(0, 16)}...</span>
          </p>
          <p>
            <span className="text-iron-500">Registrado: </span>
            {user?.created_at
              ? new Date(user.created_at).toLocaleDateString('es-AR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })
              : '—'}
          </p>
        </div>
      </div>
    </div>
  )
}
