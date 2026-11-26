import { useEffect, useState } from 'react';
import { getAllPosts, getInitialPosts, subscribePosts, type BlogPost } from '../utils/devto';

interface DevtoPostsState {
  posts: BlogPost[];
  loading: boolean;
  error: boolean;
}

/* One subscription over the module-level Dev.to cache. Home and Blog both use
   this, so a session makes a single request and a background revalidation
   updates every mounted list instead of only the cache object. */
export function useDevtoPosts(limit?: number): DevtoPostsState {
  const [initialPosts] = useState<BlogPost[]>(() => getInitialPosts());
  const [all, setAll] = useState<BlogPost[]>(initialPosts);
  const [loading, setLoading] = useState(initialPosts.length === 0);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const unsubscribe = subscribePosts(next => {
      if (cancelled) return;
      setAll(next);
      setError(false);
    });

    getAllPosts()
      .then(next => {
        if (cancelled) return;
        setAll(next);
        setError(false);
      })
      .catch(() => {
        if (!cancelled && initialPosts.length === 0) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [initialPosts.length]);

  return {
    posts: limit === undefined ? all : all.slice(0, limit),
    loading,
    error,
  };
}
