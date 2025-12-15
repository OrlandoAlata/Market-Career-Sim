const client = require("./client");
const bcrypt = require("bcrypt");

const createUser = async (user) => {
  if (!user.username.trim() || !user.password.trim()) {
    throw Error("User and password needed!");
  }
  user.password = await bcrypt.hash(user.password, 5);
  const SQL = `
    INSERT INTO users(username, password)
    VALUES ($1, $2, $3)
    RETURNING *
    `;

  const response = await client.query(SQL, [user.username, user.password]);

  return response.rows[0];
};

module.exports = {
  createUser,
};
