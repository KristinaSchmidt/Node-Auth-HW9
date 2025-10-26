export default function errorHandler(err, req, res, next) {
  const status =
    err.status ||
    err.statusCode ||
    (typeof err.code === "number" ? err.code : 500);

  const message = err.message || "Internal Server Error";
  res.status(status).json({ message });
}