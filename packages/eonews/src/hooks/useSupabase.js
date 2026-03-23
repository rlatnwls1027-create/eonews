import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useArticles() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .order('published_at', { ascending: false })
      if (!error && data) setArticles(data)
      setLoading(false)
    }
    fetch()
  }, [])

  return { articles, loading }
}

export function useProgress(userId) {
  const [progress, setProgress] = useState([])

  useEffect(() => {
    if (!userId) return
    const fetch = async () => {
      const { data } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', userId)
        .order('completed_at', { ascending: false })
      if (data) setProgress(data)
    }
    fetch()
  }, [userId])

  const saveProgress = async (articleId, levelUsed, score) => {
    const { data, error } = await supabase
      .from('user_progress')
      .insert({ user_id: userId, article_id: articleId, level_used: levelUsed, score })
    if (!error && data) setProgress((p) => [data[0], ...p])
  }

  return { progress, saveProgress }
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
