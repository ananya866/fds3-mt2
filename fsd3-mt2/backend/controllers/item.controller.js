const mongoose = require("mongoose");
const Item = require("../models/Item");

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

exports.createItem = asyncHandler(async (req, res) => {
  const item = await Item.create({ ...req.body, status: "Open" });
  res.status(201).json(item);
});

exports.getItems = asyncHandler(async (req, res) => {
  const { search, reportType, category } = req.query;
  const filter = {};
  if (search) filter.itemName = { $regex: search, $options: "i" };
  if (reportType) filter.reportType = reportType;
  if (category) filter.category = category;
  const items = await Item.find(filter).sort({ createdAt: -1 });
  res.json(items);
});

exports.getItemById = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid item ID" });
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
});

exports.updateItem = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid item ID" });
  const allowed = ["itemName", "description", "reportType", "category", "location", "reportDate", "studentName", "rollNumber", "contactEmail", "status"];
  const updates = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  });
  const item = await Item.findByIdAndUpdate(req.params.id, updates, {
    new: true, runValidators: true
  });
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
});

exports.deleteItem = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid item ID" });
  const item = await Item.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json({ message: "Item report deleted successfully" });
});
