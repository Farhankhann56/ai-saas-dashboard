import { useCallback, useEffect, useState } from 'react';
import axiosClient from '../lib/axiosClient';

/**
 * Generic GET-data hook so feature pages don't hand-roll loading/error state
 * for every request. Feature-specific `api/*Api.js` modules should still own
 * the actual endpoint URL/params — this hook just wraps the call.
 *
 * @param {() => Promise<any>} requestFn - e.g. () => chatApi.getConversation(id)
 * @param {Array} deps - re-fetch whenever these change
 * @param {boolean} immediate - fetch on mount (default true)
 */
export function useFetch(requestFn, deps = [], immediate = true) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const execute = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await requestFn();
      setData(response.data ?? response);
      return response;
    } catch (err) {
      setError(err.message ?? 'Request failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    if (immediate) execute();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [execute, immediate]);

  return { data, isLoading, error, refetch: execute };
}

// Re-exported so feature api modules share a single axios instance without
// every one of them importing directly from lib/.
export { axiosClient };
