import { Item } from "./types";

interface ItemCardProps {
  item: Item;
  owned: number;
  units: number;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onManualClick?: (item: Item) => void;
  onBuyItem?: (item: Item) => void;
  onUseConsumable?: (item: Item) => void;
}

export default function ItemCard({
  item,
  owned,
  units,
  isFavorite,
  onToggleFavorite,
  onManualClick,
  onBuyItem,
  onUseConsumable
}: ItemCardProps) {
  const ups = item.cycleTime > 0 ? (item.UPC / item.cycleTime).toFixed(2) : "0";

  return (
    <article className={`item ${item.type}`}>
      <div className="item-header">
        <h2>{item.name}</h2>
        <button
          type="button"
          className={isFavorite ? "fav-btn favorited" : "fav-btn"}
          onClick={() => onToggleFavorite(item.id)}
        >
          {isFavorite ? "★ Fav" : "☆ Fav"}
        </button>
      </div>

      <h3>
        {item.type} - {item.subtype}
      </h3>

      <p>
        <strong>Owned:</strong> {owned}
      </p>
      <p>
        <strong>Cost:</strong> {item.cost} Units
      </p>
      <p>
        <strong>Units per cycle:</strong> {item.UPC}
      </p>
      <p>
        <strong>Cycle time:</strong> {item.cycleTime} seconds
      </p>
      {item.type === "generator" && (
        <p>
          <strong>Units/sec each:</strong> {ups}
        </p>
      )}

      <div className="card-buttons">
        {item.type === "generator" && item.subtype === "manual" && onManualClick && (
          <button type="button" onClick={() => onManualClick(item)}>
            Click (+{item.UPC})
          </button>
        )}

        {item.type === "generator" && item.subtype === "auto" && onBuyItem && (
          <button
            type="button"
            disabled={units < item.cost}
            onClick={() => onBuyItem(item)}
          >
            Buy ({item.cost} Units)
          </button>
        )}

        {item.type === "consumable" && onUseConsumable && (
          <button
            type="button"
            disabled={units < item.cost}
            onClick={() => onUseConsumable(item)}
          >
            Activate {item.yModifier}x ({item.cost} Units)
          </button>
        )}

        {item.type === "upgrade" && onBuyItem && (
          <button
            type="button"
            disabled={units < item.cost}
            onClick={() => onBuyItem(item)}
          >
            Buy Upgrade ({item.cost} Units)
          </button>
        )}
      </div>

      <p>{item.desc}</p>
    </article>
  );
}
