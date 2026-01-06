import type { Coffee } from "../types/coffee";
import { StarFilledIcon, StarOutlineIcon } from "./icons";

type Props = {
  coffee: Coffee;
};

export function CoffeeCard({ coffee }: Props) {
  const showPopular = Boolean(coffee.popular);
  const isAvailable = coffee.available !== false; // default true se vier undefined
  const hasRating = typeof coffee.rating === "number";
  const hasVotes = typeof coffee.votes === "number";

  return (
    <article className="flex flex-col text-white">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={coffee.image}
          alt={coffee.name}
          className="h-44 w-full rounded-2xl object-cover"
          loading="lazy"
        />

        {showPopular && (
          <span className="absolute left-3 top-3 rounded-full bg-[#F6C768] px-3 py-1 text-xs font-semibold text-[#111315]">
            Popular
          </span>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold">{coffee.name}</h3>

        <span className="shrink-0 rounded-lg bg-[#BEE3CC] px-2 py-1 text-xs font-semibold text-[#111315]">
          {coffee.price}
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm">
          {hasRating ? (
            <StarFilledIcon className="h-5 w-5 text-[#F6C768]" />
          ) : (
            <StarOutlineIcon className="h-5 w-5 text-white/30" />
          )}

          {hasRating ? (
            <>
              <span className="font-semibold">{coffee.rating!.toFixed(1)}</span>
              {hasVotes ? (
                <span className="text-white/60">({coffee.votes} votes)</span>
              ) : null}
            </>
          ) : (
            <span className="text-white/60">No ratings</span>
          )}
        </div>

        {!isAvailable && (
          <span className="text-sm font-semibold text-[#ED735D]">Sold Out</span>
        )}
      </div>
    </article>
  );
}
