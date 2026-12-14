
import { useState, useEffect, useCallback } from "react";

export default function useFetch(fetcher) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await fetcher();
      setData(result);
      return result;
    } catch (e) {
      setError(e);
      return null;
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  useEffect(() => {
    let active = true;

    async function fetchData() {
      try {
        const result = await fetcher();

        if (active) {
          setData(result);
          setError(null);
        }
      } catch (e) {
        if (active) {
          setError(e);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      active = false;
    };
  }, [fetcher]);

  return { data, loading, error, refetch: load };
}
