import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

function getJwtSecret() {
  const secret =
    process.env.JWT_SECRET ||
    process.env.SECRET_KEY ||
    (process.env.NODE_ENV !== "production" ? "event-management-dev-secret" : undefined);

  if (!secret) {
    throw new Error(
      "JWT secret is not defined. Set JWT_SECRET or SECRET_KEY in your environment."
    );
  }

  if (secret === "event-management-dev-secret") {
    console.warn(
      "Using development JWT secret fallback. Set JWT_SECRET or SECRET_KEY for production."
    );
  }

  return secret;
}

// SIGN TOKEN
export function signJwt(object, options) {
  return jwt.sign(object, getJwtSecret(), {
    ...(options && options),
    algorithm: "HS256",
  });
}

// VERIFY TOKEN
export function verifyJwt(token) {
  try {
    return jwt.verify(token, getJwtSecret());
  } catch (error) {
    return null;
  }
}