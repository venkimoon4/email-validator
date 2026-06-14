const dotenv = require("dotenv");
const mode = "dev";

if (mode === "production") {
  dotenv.config();
} else {
  dotenv.config({ path: `.env.${mode}` });
}

module.exports = {
  MODE: mode,

  PORT: process.env.PORT,

  DB_URL: process.env.DB_UR,

  GOOGLE_FETCH_DNS_URL: process.env.GOOGLE_FETCH_DNS_URL,
};
