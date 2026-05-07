import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useWorkouts } from '../hooks/useWorkouts'
import { Plus, Trash2, ArrowLeft } from 'lucide-react'
import Spinner from '../components/UI/Spinner'

const emptyExercise = () => ({ name: '', sets: '', reps: '', weight: '' })

export default function WorkoutFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { createWorkout, updateWorkout, getWorkout, loading } = useWorkouts()

  const [form, setForm] = useState({
    name: '',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  })
  const [exercises, setExercises] = useState([emptyExercise()])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    if (isEdit && !loading && !initialized) {
      const workout = getWorkout(id)
      if (workout) {
        setForm({ name: workout.name, date: workout.date, notes: workout.notes || '' })
        setExercises(
          workout.exercises?.length > 0
            ? workout.exercises.map((ex) => ({
                name: ex.name,
                sets: ex.sets ?? '',
                reps: ex.reps ?? '',
                weight: ex.weight ?? '',
              }))
            : [emptyExercise()]
        )
        setInitialized(true)
      }
    }
  }, [isEdit, loading, id, getWorkout, initialized])

  const updateExercise = (idx, field, value) => {
    setExercises((prev) => prev.map((ex, i) => (i === idx ? { ...ex, [field]: value } : ex)))
  }

  const addExercise = () => setExercises((prev) => [...prev, emptyExercise()])

  const removeExercise = (idx) => {
    if (exercises.length === 1) return
    setExercises((prev) => prev.filter((_, i) => i !== idx))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.name.trim()) {
      setError('El nombre del entreno es obligatorio.')
      return
    }

    setSaving(true)

    const cleanExercises = exercises
      .filter((ex) => ex.name.trim())
      .map((ex) => ({
        name: ex.name.trim(),
        sets: ex.sets ? parseInt(ex.sets) : null,
        reps: ex.reps ? parseInt(ex.reps) : null,
        weight: ex.weight ? parseFloat(ex.weight) : null,
      }))

    const payload = { ...form, exercises: cleanExercises }

    const { error } = isEdit
      ? await updateWorkout(id, payload)
      : await createWorkout(payload)

    if (error) {
      setError(error)
      setSaving(false)
    } else {
      navigate('/workouts')
    }
  }

  if (isEdit && loading && !initialized) return <Spinner />

  return (
    <div className="max-w-2xl animate-slide-up">
      {/* Back */}
      <Link to="/workouts" className="flex items-center gap-2 text-iron-400 hover:text-white text-xs uppercase tracking-widest mb-6 transition-colors">
        <ArrowLeft size={14} />
        Volver
      </Link>

      <h1 className="page-title mb-8">
        {isEdit ? 'EDITAR' : 'NUEVO'} ENTRENO
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic info */}
        <div className="card p-5 space-y-4">
          <h2 className="text-xs text-iron-300 uppercase tracking-widest">Info general</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Nombre del entreno *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field"
                placeholder="Ej: Push Day A"
                required
              />
            </div>
            <div>
              <label className="label">Fecha</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="input-field"
                required
              />
            </div>
          </div>

          <div>
            <label className="label">Notas (opcional)</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="input-field resize-none"
              rows={2}
              placeholder="Observaciones, cómo te sentiste..."
            />
          </div>
        </div>

        {/* Exercises */}
        <div className="card p-5 space-y-4">
          <h2 className="text-xs text-iron-300 uppercase tracking-widest">Ejercicios</h2>

          <div className="space-y-3">
            {exercises.map((ex, idx) => (
              <div key={idx} className="bg-iron-800/50 border border-iron-700 p-3">
                <div className="grid grid-cols-12 gap-2 items-start">
                  {/* Name */}
                  <div className="col-span-12 sm:col-span-5">
                    {idx === 0 && <label className="label">Ejercicio</label>}
                    <input
                      type="text"
                      value={ex.name}
                      onChange={(e) => updateExercise(idx, 'name', e.target.value)}
                      className="input-field"
                      placeholder="Nombre"
                    />
                  </div>
                  {/* Sets */}
                  <div className="col-span-3 sm:col-span-2">
                    {idx === 0 && <label className="label">Series</label>}
                    <input
                      type="number"
                      value={ex.sets}
                      onChange={(e) => updateExercise(idx, 'sets', e.target.value)}
                      className="input-field text-center"
                      placeholder="4"
                      min="1"
                    />
                  </div>
                  {/* Reps */}
                  <div className="col-span-3 sm:col-span-2">
                    {idx === 0 && <label className="label">Reps</label>}
                    <input
                      type="number"
                      value={ex.reps}
                      onChange={(e) => updateExercise(idx, 'reps', e.target.value)}
                      className="input-field text-center"
                      placeholder="8"
                      min="1"
                    />
                  </div>
                  {/* Weight */}
                  <div className="col-span-4 sm:col-span-2">
                    {idx === 0 && <label className="label">Peso (kg)</label>}
                    <input
                      type="number"
                      value={ex.weight}
                      onChange={(e) => updateExercise(idx, 'weight', e.target.value)}
                      className="input-field text-center"
                      placeholder="60"
                      min="0"
                      step="0.5"
                    />
                  </div>
                  {/* Delete */}
                  <div className={`col-span-2 sm:col-span-1 flex justify-end ${idx === 0 ? 'pt-6' : ''}`}>
                    <button
                      type="button"
                      onClick={() => removeExercise(idx)}
                      disabled={exercises.length === 1}
                      className="p-2 text-iron-500 hover:text-danger transition-colors disabled:opacity-20"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addExercise}
            className="flex items-center gap-2 text-xs text-iron-300 hover:text-acid uppercase tracking-widest transition-colors"
          >
            <Plus size={14} />
            Agregar ejercicio
          </button>
        </div>

        {error && (
          <p className="text-danger text-xs border border-danger/30 bg-danger/5 px-3 py-2">
            {error}
          </p>
        )}

        <div className="flex items-center gap-3">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Guardando...' : isEdit ? 'Guardar cambios' : 'Crear entreno'}
          </button>
          <Link to="/workouts" className="btn-ghost">
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  )
}
