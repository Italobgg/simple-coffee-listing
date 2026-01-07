import { useState } from "react";
import { CoffeeList } from "./components/CoffeeList";
import bgCafe from "./assets/bg-cafe.jpg";

type Filter = "all" | "available";

export default function App() {
  const [filter, setFilter] = useState<Filter>("all");

  return (
    <div className="min-h-screen bg-[#111315] text-white">
      <div className="relative z-0 h-56 w-full sm:h-72">
        <img
          src={bgCafe}
          alt=""
          className="h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#111315]/55" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-12">
        <section className="-mt-16 rounded-2xl bg-[#1B1D1F] px-6 py-10 sm:-mt-20 sm:px-10">
          <header className="text-center">
            <h1 className="text-3xl font-semibold">Our Collection</h1>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/70">
              Introducing our Coffee Collection, a selection of unique coffees from
              different roast types and origins, expertly roasted in small batches
              and shipped fresh weekly.
            </p>

            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={[
                  "rounded-xl px-4 py-2 text-sm font-medium transition",
                  filter === "all"
                    ? "bg-[#6F757C] text-white"
                    : "bg-transparent text-white/80 hover:bg-white/5",
                ].join(" ")}
              >
                All Products
              </button>

              <button
                type="button"
                onClick={() => setFilter("available")}
                className={[
                  "rounded-xl px-4 py-2 text-sm font-medium transition",
                  filter === "available"
                    ? "bg-[#6F757C] text-white"
                    : "bg-transparent text-white/80 hover:bg-white/5",
                ].join(" ")}
              >
                Available Now
              </button>
            </div>
          </header>

          <CoffeeList onlyAvailable={filter === "available"} />
        </section>
      </main>
    </div>
  );
}