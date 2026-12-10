import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addItem } from "./api";
import { Item } from "./types";

interface AddItemProps {
  onItemAdded: (item: Item) => void;
}

export default function AddItem({ onItemAdded }: AddItemProps) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [type, setType] = useState("generator");
  const [subtype, setSubtype] = useState("auto");
  const [cost, setCost] = useState("50");
  const [upc, setUpc] = useState("2");
  const [cycleTime, setCycleTime] = useState("2.5");
  const [desc, setDesc] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      const created = await addItem({
        name: name.trim(),
        type,
        subtype,
        cost: Number(cost),
        UPC: Number(upc),
        cycleTime: Number(cycleTime),
        desc: desc.trim() || "Custom InfraClicker item."
      });
      console.log("Created item:", created);
      onItemAdded(created);
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Could not save item. Make sure the Express server is running.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="add-content">
      <h1>Add New Game Item</h1>
      <p>Use this form to create a new generator, upgrade, or consumable for InfraClicker.</p>

      {error && <p className="error-msg">{error}</p>}

      <form onSubmit={handleSubmit} className="item-form">
        <div className="field">
          <label htmlFor="item-name">Item Name:</label>
          <input
            type="text"
            id="item-name"
            required
            minLength={3}
            maxLength={30}
            placeholder="ex. Ultra Clicker"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="item-type">Item Category:</label>
          <select id="item-type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="generator">Generator</option>
            <option value="consumable">Consumable Status Effect</option>
            <option value="upgrade">Passive Upgrade</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="item-subtype">Mode:</label>
          <select id="item-subtype" value={subtype} onChange={(e) => setSubtype(e.target.value)}>
            <option value="auto">Auto (runs every second)</option>
            <option value="manual">Manual (click to earn)</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="base-cost">Base Cost (Units):</label>
          <input
            type="number"
            id="base-cost"
            required
            min={1}
            max={1000000}
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="upc">Units Per Cycle:</label>
          <input
            type="number"
            id="upc"
            required
            min={0}
            step={0.5}
            value={upc}
            onChange={(e) => setUpc(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="cycle-time">Cycle Time (Seconds):</label>
          <input
            type="number"
            id="cycle-time"
            required
            min={0.1}
            max={60}
            step={0.1}
            value={cycleTime}
            onChange={(e) => setCycleTime(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="item-description">Description:</label>
          <textarea
            id="item-description"
            rows={4}
            maxLength={200}
            placeholder="Describe item's function and impact on gameplay or anything else"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>

        <button type="submit" className="submit-btn" disabled={saving}>
          {saving ? "Saving..." : "Add Generator"}
        </button>
      </form>
    </main>
  );
}
