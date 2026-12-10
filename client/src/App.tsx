import { useEffect, useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import { getItems } from "./api";
import { Item } from "./types";
import ItemCard from "./ItemCard";
import Store from "./Store";
import About from "./About";
import AddItem from "./AddItem";

export default function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Game state
  const [units, setUnits] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [ownedCounts, setOwnedCounts] = useState<Record<number, number>>({});

  // Search and filter state
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [onlyFavs, setOnlyFavs] = useState(false);

  // Favorites saved in localStorage
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem("infraclicker_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("infraclicker_favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Load items from Express API
  useEffect(() => {
    async function loadData() {
      try {
        const data = await getItems();
        console.log("Loaded items from API:", data.length);
        setItems(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load items from the Express API.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Auto-generator loop (ticks every 1 second)
  useEffect(() => {
    const timer = setInterval(() => {
      let gainPerSec = 0;
      for (const item of items) {
        const count = ownedCounts[item.id] || 0;
        if (item.type === "generator" && item.subtype === "auto" && count > 0 && item.cycleTime > 0) {
          gainPerSec += (item.UPC / item.cycleTime) * count;
        }
      }
      if (gainPerSec > 0) {
        setUnits((prev) => prev + gainPerSec * multiplier);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [items, ownedCounts, multiplier]);

  function toggleFavorite(id: number) {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  }

  function handleManualClick(item: Item) {
    setUnits((prev) => prev + item.UPC * multiplier);
  }

  function handleBuyItem(item: Item) {
    if (units < item.cost) return;
    setUnits((prev) => prev - item.cost);
    setOwnedCounts((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1
    }));
  }

  function handleUseConsumable(item: Item) {
    if (units < item.cost) return;
    setUnits((prev) => prev - item.cost);
    setMultiplier(item.yModifier);
    setTimeout(() => {
      setMultiplier(1);
    }, item.cycleTime * 1000);
  }

  function handleItemAdded(newItem: Item) {
    setItems((prev) => [...prev, newItem]);
  }

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || item.type === category;
    const matchesFav = !onlyFavs || favorites.includes(item.id);
    return matchesSearch && matchesCategory && matchesFav;
  });

  // Calculate current units per second for display
  let unitsPerSec = 0;
  for (const item of items) {
    const count = ownedCounts[item.id] || 0;
    if (item.type === "generator" && item.subtype === "auto" && count > 0 && item.cycleTime > 0) {
      unitsPerSec += (item.UPC / item.cycleTime) * count * multiplier;
    }
  }

  return (
    <div>
      <header className="site-header">
        <h1>InfraClicker</h1>
        <nav>
          <ul className="nav-list">
            <li>
              <NavLink to="/" end title="The main page!">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/store" title="The big store! (not the little one)">
                Store
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" title="The about page.">
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/add" title="Add a new generator or upgrade">
                Add Item
              </NavLink>
            </li>
          </ul>
        </nav>
        <hr />
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <main className="main-content">
              <h1>Game</h1>
              <p>
                Click manual generators to earn units, then buy auto-generators or
                activate consumables.
              </p>

              <div className="unit-counter">
                <strong>Units:</strong> {units.toFixed(1)} |{" "}
                <strong>Units/sec:</strong> {unitsPerSec.toFixed(2)} |{" "}
                <strong>Multiplier:</strong> {multiplier}x
              </div>

              <div className="filter-bar">
                <input
                  type="text"
                  placeholder="Search items..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="all">All Categories</option>
                  <option value="generator">Generator</option>
                  <option value="consumable">Consumable</option>
                  <option value="upgrade">Upgrade</option>
                </select>
                <label className="fav-filter">
                  <input
                    type="checkbox"
                    checked={onlyFavs}
                    onChange={(e) => setOnlyFavs(e.target.checked)}
                  />
                  Favorites Only ({favorites.length})
                </label>
              </div>

              {loading && <p>Loading items...</p>}
              {error && <p className="error-msg">{error}</p>}

              {!loading && !error && (
                <section className="game-interface">
                  {filteredItems.length === 0 ? (
                    <p>No items match your filter.</p>
                  ) : (
                    filteredItems.map((item) => (
                      <ItemCard
                        key={item.id}
                        item={item}
                        owned={ownedCounts[item.id] || 0}
                        units={units}
                        isFavorite={favorites.includes(item.id)}
                        onToggleFavorite={toggleFavorite}
                        onManualClick={handleManualClick}
                        onBuyItem={handleBuyItem}
                        onUseConsumable={handleUseConsumable}
                      />
                    ))
                  )}
                </section>
              )}
            </main>
          }
        />
        <Route
          path="/store"
          element={
            <Store
              items={items}
              ownedCounts={ownedCounts}
              units={units}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onBuyItem={handleBuyItem}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/add" element={<AddItem onItemAdded={handleItemAdded} />} />
      </Routes>

      <footer className="page-footer">
        <hr />
        <p>&copy; 2026 InfraClicker. Billions of rights reserved.</p>
        <ul className="footer-links">
          <li>
            <a
              href="https://github.com/Burlingamer"
              target="_blank"
              rel="noreferrer"
              title="Visit my GitHub page"
            >
              GitHub
            </a>
          </li>
        </ul>
      </footer>
    </div>
  );
}
