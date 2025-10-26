import jwt from "jsonwebtoken";
import Client from "../db/models/Client.js";
import HttpError from "../utils/HttpError.js";

const { JWT_SECRET } = process.env;

export const authenticate = async (req, _res, next) => {
  const header = (req.headers.authorization || "").trim();
  if (!header) throw HttpError(401, "Missing Authorization header");

  const [scheme, token] = header.split(/\s+/);
  if (!/^bearer$/i.test(scheme)) throw HttpError(401, "Authorization header must have Bearer type");
  if (!token) throw HttpError(401, "Missing token");

  const payload = jwt.verify(token, JWT_SECRET);
  const user = await Client.findByPk(payload.id);
  if (!user) throw HttpError(401, "Invalid token");

  req.user = user;
  next();
};

export const adminOnly = (req, _res, next) => {
  if (req.user.role !== "admin") throw HttpError(403, "Access denied");
  next();
};