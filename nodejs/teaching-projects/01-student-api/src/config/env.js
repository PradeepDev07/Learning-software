// CONFIG: centralizes environment parsing so the rest of the app uses one predictable config object.
require("dotenv").config();

const env = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  corsOrigin: process.env.CORS_ORIGIN || "*"
};

module.exports = env;
