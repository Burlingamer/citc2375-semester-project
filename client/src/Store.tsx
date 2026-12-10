import { Item } from "./types";
import ItemCard from "./ItemCard";

interface StoreProps {
  items: Item[];
  ownedCounts: Record<number, number>;
  units: number;
  favorites: number[];
  onToggleFavorite: (id: number) => void;
  onBuyItem: (item: Item) => void;
}

export default function Store({
  items,
  ownedCounts,
  units,
  favorites,
  onToggleFavorite,
  onBuyItem
}: StoreProps) {
  return (
    <main className="store-content">
      <h1>InfraStore</h1>
      <p>
        This is the InfraClicker store page. You currently have{" "}
        <strong>{units.toFixed(1)}</strong> units to spend.
      </p>

      <section className="game-interface">
        {items.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            owned={ownedCounts[item.id] || 0}
            units={units}
            isFavorite={favorites.includes(item.id)}
            onToggleFavorite={onToggleFavorite}
            onBuyItem={onBuyItem}
          />
        ))}
      </section>
    </main>
  );
}
