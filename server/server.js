const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Custom request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// In-memory collection (from data.js)
const items = [
  {
    id: 1,
    name: "Starter Clicker",
    desc: "Manual unit generator, starter item.",
    type: "generator",
    subtype: "manual",
    yType: "unit",
    level: 0,
    count: 0,
    UPC: 1,
    cycleTime: 1,
    cost: 10,
    yModifier: 1,
    PCPC: 0
  },
  {
    id: 2,
    name: "AutoClicker",
    desc: "Standard auto unit generator.",
    type: "generator",
    subtype: "auto",
    yType: "unit",
    level: 0,
    count: 0,
    UPC: 1,
    cycleTime: 5,
    cost: 20,
    yModifier: 1,
    PCPC: 0
  },
  {
    id: 3,
    name: "Overclock",
    desc: "Time-based consumable that temporarily boosts unit production.",
    type: "consumable",
    subtype: "manual",
    yType: "unit",
    level: 0,
    count: 0,
    UPC: 0,
    cycleTime: 10,
    cost: 50,
    yModifier: 2,
    PCPC: 0
  },
  {
    id: 4,
    name: "Starter Crank",
    desc: "Cheap super low power generator to support advanced upgrades.",
    type: "generator",
    subtype: "manual",
    yType: "power",
    level: 0,
    count: 0,
    UPC: 0.5,
    cycleTime: 0.25,
    cost: 100,
    yModifier: 1,
    PCPC: 0
  },
  {
    id: 5,
    name: "Assembler",
    desc: "Advanced auto generator that produces units at a higher rate.",
    type: "generator",
    subtype: "auto",
    yType: "unit",
    level: 0,
    count: 0,
    UPC: 2,
    cycleTime: 1,
    cost: 50,
    yModifier: 1,
    PCPC: 0.05
  },
  {
    id: 6,
    name: "Power Surge",
    desc: "Time-based consumable that temporarily boosts power production.",
    type: "consumable",
    subtype: "manual",
    yType: "power",
    level: 0,
    count: 0,
    UPC: 0,
    cycleTime: 5,
    cost: 100,
    yModifier: 3,
    PCPC: 0
  }
];

let nextId = 7;

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Get all items
app.get("/api/items", (req, res) => {
  res.status(200).json(items);
});

// Get one item by ID
app.get("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((i) => i.id === id);

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  res.status(200).json(item);
});

// Create a new item
app.post("/api/items", (req, res) => {
  const { name, desc, type, subtype, yType, UPC, cycleTime, cost, yModifier } = req.body;

  if (!name || !type) {
    return res.status(400).json({ error: "Name and type are required" });
  }

  const newItem = {
    id: nextId++,
    name: name,
    desc: desc || "Custom InfraClicker item.",
    type: type,
    subtype: subtype || "auto",
    yType: yType || "unit",
    level: 0,
    count: 0,
    UPC: Number(UPC) || 1,
    cycleTime: Number(cycleTime) || 1,
    cost: Number(cost) || 10,
    yModifier: Number(yModifier) || 1,
    PCPC: 0
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

// Update an existing item
app.put("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((i) => i.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  items[index] = {
    ...items[index],
    ...req.body,
    id: id
  };

  res.status(200).json(items[index]);
});

// Delete an item
app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((i) => i.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  const removed = items.splice(index, 1)[0];
  res.status(200).json({ message: "Item deleted", item: removed });
});

// Start the server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`API listening on port ${PORT}`);
});
