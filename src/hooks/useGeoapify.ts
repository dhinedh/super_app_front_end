// src/hooks/useGeoapifyAutocomplete.ts
import { useState, useEffect } from 'react';

const API_KEY = '0207ab2e5eac42e38464aa5f18633506';
const BASE_URL = 'https://api.geoapify.com/v1/geocode/autocomplete';

export function useGeoapifyAutocomplete(query: string) {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!query || query.length < 3) return;

      setLoading(true);
      try {
        const res = await fetch(
          `${BASE_URL}?text=${encodeURIComponent(query)}&apiKey=${API_KEY}&limit=5`
        );
        const json = await res.json();
        setResults(json.features || []);
      } catch (err) {
        console.error('Geoapify fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchData, 300); 
    return () => clearTimeout(timer);
  }, [query]);

  return { results, loading };
}
