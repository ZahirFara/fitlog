import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useWorkouts } from '../hooks/useWorkouts'
import { Plus, TrendingUp, Dumbbell, Calendar, Flame } from 'lucide-react'
import Spinner from '../components/UI/Spinner'

function StatCard({ label, value, icon: Icon, accent = false }) {
  return (
    <div className={`card p-5 flex items-center justify-between ${accent ? 'border-acid' : ''}`}>
      <div>
        <p className="text-xs text-iron-400 uppercase tracking-widest mb-1">{label}</p>
        <p className={`font-display text-4xl tracking-wide ${accent ? 'text-acid' : 'text-white'}`}>
          {value}
        </p>
      </div>
      <Icon size={24} className={accent ? 'text-acid' : 'text-iron-500'} />
    </div>
  )
}

function WorkoutRow({ workout }) {
  const exerciseCount = workout.exercises?.length || 0
  const date = new Date(workout.date + 'T00:00:00').toLocaleDateString('es-AR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })

  return (
    <Link
      to={`/workouts/${workout.id}/edit`}
      className="flex items-center justify-between py-3 border-b border-iron-800 hover:bg-iron-800/40 px-2 -mx-2 transition-colors group"
    >
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-1.5 bg-acid rounded-full" />
        <span className="text-sm text-iron-100 group-hover:text-white transition-colors">
          {workout.name}
        </span>
      </div>
      <div className="flex items-center gap-4 text-xs text-iron-400">
        <span>{exerciseCount} ejercicios</span>
        <span>{date}</span>
      </div>
    </Link>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  const { workouts, loading } = useWorkouts()

  const firstName = user?.user_metadata?.full_name?.split(' ')[0] || 'atleta'

  // Stats
  const totalWorkouts = workouts.length
  const thisWeek = workouts.filter((w) => {
    const wDate = new Date(w.date)
    const now = new Date()
    const weekStart = new Date(now)
    weekStart.setDate(now.getDate() - now.getDay())
    return wDate >= weekStart
  }).length

  const totalExercises = workouts.reduce((acc, w) => acc + (w.exercises?.length || 0), 0)
  const recent = workouts.slice(0, 5)

  if (loading) return <Spinner />

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-iron-400 uppercase tracking-widest mb-1">Bienvenido,</p>
          <h1 className="font-display text-5xl text-white tracking-wide uppercase">
            {firstName}
          </h1>
        </div>
        <Link to="/workouts/new" className="btn-primary flex items-center gap-2">
          <Plus size={14} />
          Nuevo
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Total entrenos" value={totalWorkouts} icon={Dumbbell} accent />
        <StatCard label="Esta semana" value={thisWeek} icon={Flame} />
        <StatCard label="Total ejercicios" value={totalExercises} icon={TrendingUp} />
        <StatCard
          label="Último entreno"
          value={workouts[0] ? new Date(workouts[0].date + 'T00:00:00').toLocaleDateString('es-AR', { day: 'numeric', month: 'short' }) : '—'}
          icon={Calendar}
        />
      </div>

      {/* Recent workouts */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs text-iron-300 uppercase tracking-widest">Últimos entrenos</h2>
          <Link to="/workouts" className="text-xs text-acid hover:text-acid-dark uppercase tracking-widest transition-colors">
            Ver todos →
          </Link>
        </div>

        <div className="card p-4">
          {recent.length === 0 ? (
            <div className="text-center py-10">
              <Dumbbell size={32} className="text-iron-600 mx-auto mb-3" />
              <p className="text-iron-400 text-sm">Sin entrenos todavía.</p>
              <Link to="/workouts/new" className="text-acid text-xs uppercase tracking-widest hover:text-acid-dark transition-colors mt-2 inline-block">
                Registrar primer entreno →
              </Link>
            </div>
          ) : (
            recent.map((w) => <WorkoutRow key={w.id} workout={w} />)
          )}
        </div>
      </div>
    </div>
  )
}
