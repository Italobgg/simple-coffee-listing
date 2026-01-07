import type { Coffee } from "../types/coffee";
import { useCoffees } from "../hooks/useCoffees";
import { CoffeeCard } from "./CoffeeCard";

type Props = {
  onlyAvailable: boolean;
};

export function CoffeeList({ onlyAvailable }: Props) {
  const { coffees, loading, error } = useCoffees();

  const filtered: Coffee[] = onlyAvailable
    ? coffees.filter((c) => c.available)
    : coffees;

  if (!loading && !error && filtered.length === 0) {
    return (
      <div className="mt-10 rounded-xl bg-white/5 p-6 text-center text-white/70">
        Nenhum café disponível no momento.
      </div>
    );
  }

  if (loading) {
    return <div className="mt-10 text-white/70">Carregando cafés...</div>;
  }

  if (error) {
    return (
      <div className="mt-10 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-200">
        {error}
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {filtered.map((coffee) => (
        <CoffeeCard key={coffee.id} coffee={coffee} />
      ))}
    </div>
  );
}
