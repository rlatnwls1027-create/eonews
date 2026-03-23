import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useMaterials(filters = {}) {
  const [materials, setMaterials] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      let query = supabase.from('materials').select('*').order('download_count', { ascending: false })
      if (filters.grade) query = query.eq('grade', filters.grade)
      if (filters.type && filters.type !== '전체') query = query.eq('type', filters.type)
      if (filters.unit && filters.unit !== '전체') query = query.eq('unit', filters.unit)
      const { data, error } = await query
      if (!error && data) setMaterials(data)
      setLoading(false)
    }
    fetch()
  }, [filters.grade, filters.type, filters.unit])

  return { materials, loading }
}

export function useAuth() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = (email, password) => supabase.auth.signInWithPassword({ email, password })
  const signUp = (email, password) => supabase.auth.signUp({ email, password })
  const signOut = () => supabase.auth.signOut()

  return { user, signIn, signUp, signOut }
}

export function useCommunity() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from('community_posts')
        .select('*, author:author_id(*)')
        .order('created_at', { ascending: false })
      if (data) setPosts(data)
    }
    fetch()
  }, [])

  return { posts }
}
