const users = require("../data/users");

function getAll(role) {
  if (!role) {
    return users;
  }

  return users.filter((user) => user.role === role);
}

function getById(id) {
  return users.find((user) => user.id === id);
}

function getByEmail(email) {
  return users.find((user) => user.email === email);
}

function create(data) {
  const nextId = users.length > 0 ? Math.max(...users.map((user) => user.id)) + 1 : 1;
  const newUser = {
    id: nextId,
    name: data.name,
    email: data.email,
    role: data.role || "user",
    createdAt: new Date().toISOString().slice(0, 10)
  };

  users.push(newUser);

  return newUser;
}

function update(id, data) {
  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    return null;
  }

  const { id: ignoredId, createdAt: ignoredCreatedAt, ...allowedUpdates } = data;

  users[userIndex] = {
    ...users[userIndex],
    ...allowedUpdates
  };

  return users[userIndex];
}

function remove(id) {
  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    return false;
  }

  users.splice(userIndex, 1);
  return true;
}

module.exports = {
  getAll,
  getById,
  getByEmail,
  create,
  update,
  remove
};
