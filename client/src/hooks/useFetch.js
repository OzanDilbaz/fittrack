import { useState, useEffect, useCallback } from 'react';
import { api } from '../api/client';

export function useFetch(path, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(path));
  const [error, setError] = useState('');

  const refetch = useCallback(async () => {
    if (!path) return;
    setLoading(true);
    setError('');
    try {
      const res = await api.get(path);
      setData(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    refetch();
  }, [refetch, ...deps]);

  return { data, loading, error, refetch, setData };
}