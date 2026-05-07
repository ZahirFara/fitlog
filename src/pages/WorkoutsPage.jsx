import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useWorkouts } from '../hooks/useWorkouts'
import { Plus, Pencil, Trash2, Dumbbell } from 'lucide-react'
import Spinner from '../components/UI/Spinner'

export default function WorkoutsPage() {
  const { workouts, loading, deleteWorkout } = useWorkouts()
  const [deletingId, setDeletingId] = useState(null)

  const handleDelete = async (id, name) => {
    if (!confirm(`¿Eliminar "${name}"?`)) return
    setDeletingId(id)
    await deleteWorkout(id)
    setDeletingId(null)
  }

  if (loading) return <Spinner />

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex items-end justify-between">
        <h1 className="page-title">ENTRENOS</h1>
        <Link to="/workouts/new" className="btn-primary flex items-center gap-2">
          <Plus size={14} />
          Nuevo
        </Link>
      </div>

      {workouts.length === 0 ? (
        <div className="card p-16 text-center">
          <Dumbbell size={40} className="text-iron-600 mx-auto mb-4" />
          <p className="text-iron-400 text-sm mb-4">Sin entrenos registrados.</p>
          <Link to="/workouts/new" className="btn-primary inline-flex items-center gap-2">
            <Plus size={14} />
            Crear entreno
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {workouts.map((workout) => {
            const date = new Date(workout.date + 'T00:00:00').toLocaleDateString('es-AR', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })
            const exerciseCount = workout.exercises?.length || 0

            return (
              <div key={workout.id} className="card p-4 flex items-center justify-between group hover:border-iron-500 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-1.5 h-8 bg-acid flex-shrink-0" />
                    <div>
                      <p className="text-white text-sm font-medium">{workout.name}</p>
                      <p className="text-iron-400 text-xs capitalize">{date}</p>
                    </div>
                  </div>
                  {workout.notes && (
                    <p className="text-iron-500 text-xs ml-4.5 mt-1 truncate">{workout.notes}</p>
                  )}
                </div>

                <div className="flex items-center gap-4 ml-4">
                  <span className="text-xs text-iron-400 hidden sm:block">
                    {exerciseCount} {exerciseCount === 1 ? 'ejercicio' : 'ejercicios'}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/workouts/${workout.id}/edit`}
                      className="p-2 text-iron-400 hover:text-acid transition-colors"
                    >
                      <Pencil size={14} />
                    </Link>
                    <button
                      onClick={() => handleDelete(workout.id, workout.name)}
                      disabled={deletingId === workout.id}
                      className="p-2 text-iron-400 hover:text-danger transition-colors disabled:opacity-40"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
