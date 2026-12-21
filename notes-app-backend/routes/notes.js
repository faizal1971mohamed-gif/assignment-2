const router = require('express').Router();
const Note = require('../models/Note');
router.use(require('../middleware/auth'));
// only these fields can be set by the client
const pick = (body = {}) =>
  Object.fromEntries(["title", "content"].filter((k) => k in body).map((k) => [k, body[k]]));

router.get('/', async (req, res) => {
  res.json(await Note.find({ user: req.userId }).sort('-createdAt'));
});

router.get('/:id', async (req, res) => {
  const item = await Note.findOne({ _id: req.params.id, user: req.userId });
  if (!item) return res.status(404).json({ message: 'Note not found' });
  res.json(item);
});

router.post('/', async (req, res) => {
  const item = await Note.create({ ...pick(req.body), user: req.userId });
  res.status(201).json(item);
});

router.put('/:id', async (req, res) => {
  const item = await Note.findOneAndUpdate({ _id: req.params.id, user: req.userId }, pick(req.body), { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Note not found' });
  res.json(item);
});

router.delete('/:id', async (req, res) => {
  const item = await Note.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!item) return res.status(404).json({ message: 'Note not found' });
  res.json({ message: 'Note deleted' });
});

module.exports = router;
