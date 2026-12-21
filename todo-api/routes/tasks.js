const router = require('express').Router();
const Task = require('../models/Task');

// only these fields can be set by the client
const pick = (body = {}) =>
  Object.fromEntries(["title", "completed"].filter((k) => k in body).map((k) => [k, body[k]]));

router.get('/', async (req, res) => {
  res.json(await Task.find({  }).sort('-createdAt'));
});

router.get('/:id', async (req, res) => {
  const item = await Task.findOne({ _id: req.params.id });
  if (!item) return res.status(404).json({ message: 'Task not found' });
  res.json(item);
});

router.post('/', async (req, res) => {
  const item = await Task.create({ ...pick(req.body) });
  res.status(201).json(item);
});

router.put('/:id', async (req, res) => {
  const item = await Task.findOneAndUpdate({ _id: req.params.id }, pick(req.body), { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Task not found' });
  res.json(item);
});

router.delete('/:id', async (req, res) => {
  const item = await Task.findOneAndDelete({ _id: req.params.id });
  if (!item) return res.status(404).json({ message: 'Task not found' });
  res.json({ message: 'Task deleted' });
});

module.exports = router;
