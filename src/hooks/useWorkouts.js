import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

export function useWorkouts() {
  const { user } = useAuth()
  const [workouts, setWorkouts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchWorkouts = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data, error } = await supabase
      .from('workouts')
      .select('*, exercises(*)')
      .eq('user_id', user.id)
      .order('date', { ascending: false })

    if (error) setError(error.message)
    else setWorkouts(data || [])
    setLoading(false)
  }, [user])

  useEffect(() => {
    fetchWorkouts()
  }, [fetchWorkouts])

  const createWorkout = async (workoutData) => {
    const { name, date, notes, exercises } = workoutData

    const { data: workout, error: wErr } = await supabase
      .from('workouts')
      .insert({ name, date, notes, user_id: user.id })
      .select()
      .single()

    if (wErr) return { error: wErr.message }

    if (exercises?.length > 0) {
      const exerciseRows = exercises.map((ex) => ({
        ...ex,
        workout_id: workout.id,
      }))
      const { error: eErr } = await supabase.from('exercises').insert(exerciseRows)
      if (eErr) return { error: eErr.message }
    }

    await fetchWorkouts()
    return { data: workout }
  }

  const updateWorkout = async (id, workoutData) => {
    const { name, date, notes, exercises } = workoutData

    const { error: wErr } = await supabase
      .from('workouts')
      .update({ name, date, notes, updated_at: new Date().toISOString() })
      .eq('id', id)
      .eq('user_id', user.id)

    if (wErr) return { error: wErr.message }

    // Replace exercises: delete old, insert new
    await supabase.from('exercises').delete().eq('workout_id', id)

    if (exercises?.length > 0) {
      const exerciseRows = exercises.map((ex) => ({
        name: ex.name,
        sets: ex.sets,
        reps: ex.reps,
        weight: ex.weight,
        workout_id: id,
      }))
      const { error: eErr } = await supabase.from('exercises').insert(exerciseRows)
      if (eErr) return { error: eErr.message }
    }

    await fetchWorkouts()
    return { data: true }
  }

  const deleteWorkout = async (id) => {
    const { error } = await supabase
      .from('workouts')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id)

    if (error) return { error: error.message }
    await fetchWorkouts()
    return { data: true }
  }

  const getWorkout = (id) => workouts.find((w) => w.id === id) || null

  return {
    workouts,
    loading,
    error,
    createWorkout,
    updateWorkout,
    deleteWorkout,
    getWorkout,
    refetch: fetchWorkouts,
  }
}
