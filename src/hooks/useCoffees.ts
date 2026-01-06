import { useEffect, useState } from "react";
import { COFFEE_DATA_URL } from "../lib/constants";
import type { Coffee } from "../types/coffee";

type UseCoffeesState = {
  coffees: Coffee[];
  loading: boolean;
  error: string | null;
};

export function useCoffees(): UseCoffeesState {
  const [coffees, setCoffees] = useState<Coffee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(COFFEE_DATA_URL, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Falha ao buscar coffees (HTTP ${res.status})`);
        }

        const data = (await res.json()) as Coffee[];
        setCoffees(data);
      } catch (err) {
        // abort não é erro "real" para UI
        if (err instanceof DOMException && err.name === "AbortError") return;

        const message =
          err instanceof Error ? err.message : "Erro inesperado ao buscar dados";
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    load();

    return () => controller.abort();
  }, []);

  return { coffees, loading, error };
}
