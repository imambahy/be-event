import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT || 8000;

/** Secret for signing and verifying JWTs. Required: the server refuses to start without it. */
export const JWT_SECRET = (() => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET environment variable is required");
  return secret;
})();
