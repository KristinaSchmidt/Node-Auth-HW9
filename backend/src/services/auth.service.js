import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Client from "../db/models/Client.js";
import HttpError from "../utils/HttpError.js";

const { JWT_SECRET } = process.env;

const signToken = (id, role) =>
  jwt.sign({ id, role }, JWT_SECRET, { expiresIn: "24h" });

export const register = async ({ email, password }) => {
  if (!email) throw HttpError(400, "email is required");
  if (!password) throw HttpError(400, "password is required");

  const exists = await Client.findOne({ where: { email } });
  if (exists) throw HttpError(409, "Email already registered");

  const passwordHash = await bcrypt.hash(password, 10);
  await Client.create({ email, password: passwordHash });
};

export const login = async ({ email, password }) => {
  if (!email || !password) throw HttpError(400, "Email and password required");

  const user = await Client.findOne({ where: { email } });
  if (!user) throw HttpError(401, "Email or password invalid");

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw HttpError(401, "Email or password invalid");

  const token = signToken(user.id, user.role);

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      mustChangePassword: user.mustChangePassword,
    },
  };
};


export const changePassword = async (userId, newPassword) => {
  if (!newPassword) throw HttpError(400, "New password required");
  if (newPassword.length < 6)
    throw HttpError(400, "Password must have at least 6 symbols");

  const user = await Client.findByPk(userId);
  if (!user) throw HttpError(404, "User not found");

  const passwordHash = await bcrypt.hash(newPassword, 10);
  await user.update({ password: passwordHash, mustChangePassword: false });

  return { message: "Password changed successfully" };
};

export const changeEmail = async (userId, newEmail, currentPassword) => {
  if (!newEmail) throw HttpError(400, "New email required");
  if (!currentPassword) throw HttpError(400, "Current password required");

  const user = await Client.findByPk(userId);
  if (!user) throw HttpError(404, "User not found");

  const ok = await bcrypt.compare(currentPassword, user.password);
  if (!ok) throw HttpError(401, "Invalid password");

  const exists = await Client.findOne({ where: { email: newEmail } });
  if (exists) throw HttpError(409, "Email already registered");

  await user.update({ email: newEmail });

  return { message: "Email changed successfully", email: user.email };
};


export const deleteAccount = async (userId, currentPassword) => {
  if (!currentPassword) throw HttpError(400, "Current password required");

  const user = await Client.findByPk(userId);
  if (!user) throw HttpError(404, "User not found");

  const ok = await bcrypt.compare(currentPassword, user.password);
  if (!ok) throw HttpError(401, "Invalid password");

  await user.destroy();

  return { message: "Account deleted" };
};




















// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import Client from "../db/models/Client.js";
// import HttpError from "../utils/HttpError.js";
// import { findClient, getClientById } from "./client.service.js";


// const { JWT_SECRET} = process.env;


// export const register = async  payload => {
//     const hashPassword = await bcrypt.hash(payload.password, 10);
//     return Client.create({...payload, password: hashPassword});
// };


// export const login = async ({ email, password }) => {
//   const user = await findUser({ email });

//   if (!user) throw HttpError(401, "Email or password invalid");

//   const passwordCompare = await bcrypt.compare(password, user.password);
//   if (!passwordCompare) throw HttpError(401, "Email or password invalid");

//   const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "24h" });

//   await user.update({ token });

//   return {
//     token,
//     user: {
//       email: user.email,
//     },
//   };
// };
