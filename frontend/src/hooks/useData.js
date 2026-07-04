import { useState, useEffect, useCallback } from 'react'
import api from '@/utils/api'

// Generic fetch hook
export function useFetch(url, deps = []) {
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const fetch = useCallback(async () => {
    if (!url) return
    setLoading(true)
    setError(null)
    try {
      const res = await api.get(url)
      setData(res.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load')
    } finally {
      setLoading(false)
    }
  }, [url, ...deps]) // eslint-disable-line

  useEffect(() => { fetch() }, [fetch])

  return { data, loading, error, refetch: fetch }
}

// Dashboard progress
export function useDashboardProgress() {
  return useFetch('/progress/dashboard')
}

// Student assignments
export function useAssignments() {
  return useFetch('/assignments')
}

// Certificates
export function useCertificates() {
  return useFetch('/certificates')
}

// Resume
export function useResume() {
  return useFetch('/resume')
}

// Interview categories + questions
export function useInterviewCategories() {
  return useFetch('/interviews/categories')
}

export function useInterviewQuestions(category, difficulty) {
  const [questions, setQuestions] = useState([])
  const [loading,   setLoading]   = useState(false)

  const load = useCallback(async () => {
    if (!category) return
    setLoading(true)
    try {
      const params = new URLSearchParams({ limit: 10 })
      if (category)   params.set('category', category)
      if (difficulty) params.set('difficulty', difficulty)
      const res = await api.get(`/interviews/questions?${params}`)
      setQuestions(res.data.questions)
    } catch (_) {}
    finally { setLoading(false) }
  }, [category, difficulty])

  useEffect(() => { load() }, [load])
  return { questions, loading, reload: load }
}

// Interview sessions
export function useInterviewSessions() {
  return useFetch('/interviews/sessions')
}
