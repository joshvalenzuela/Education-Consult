const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  password: "lann5626",
  host: "localhost",
  port: 5432,
  database: "consult_db",
});

module.exports = pool;
