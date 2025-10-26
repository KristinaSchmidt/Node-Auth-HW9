export default function notFoundHandler(req, res) {
  res.status(404).json({ message: `${req.method} ${req.originalUrl} not found` });
}