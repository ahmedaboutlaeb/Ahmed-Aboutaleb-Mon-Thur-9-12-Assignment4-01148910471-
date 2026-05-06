const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const filePath = path.join(__dirname, "users.json");

// Helper functions
const readUsers = () => {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
};

const writeUsers = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// 1. POST /user (Add User)

app.post("/user", (req, res) => {
  const users = readUsers();
  const { name, age, email } = req.body;

  const exists = users.find((u) => u.email === email);
  if (exists) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const newUser = {
    id: Date.now().toString(),
    name,
    age,
    email,
  };

  users.push(newUser);
  writeUsers(users);

  res.status(201).json(newUser);
});

// 2. PATCH /user/:id (Update User)

app.patch("/user/:id", (req, res) => {
  const users = readUsers();
  const { id } = req.params;

  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = { ...users[index], ...req.body };
  writeUsers(users);

  res.json(users[index]);
});

// 3. DELETE /user/:id (Delete User)

app.delete("/user/:id", (req, res) => {
  const users = readUsers();
  const { id } = req.params;

  const filteredUsers = users.filter((u) => u.id !== id);

  if (users.length === filteredUsers.length) {
    return res.status(404).json({ message: "User not found" });
  }

  writeUsers(filteredUsers);
  res.json({ message: "User deleted successfully" });
});

// 4. GET /user/getByName?name=Ahmed

app.get("/user/getByName", (req, res) => {
  const users = readUsers();
  const { name } = req.query;

  const result = users.filter((u) =>
    u.name.toLowerCase().includes(name.toLowerCase()),
  );

  res.json(result);
});

// 5. GET /user (Get All Users)

app.get("/user", (req, res) => {
  const users = readUsers();
  res.json;
  // 6. GET /user/filter?minAge=25

  app.get("/user/filter", (req, res) => {
    const users = readUsers();
    const minAge = Number(req.query.minAge);

    const filtered = users.filter((u) => u.age >= minAge);

    res.json(filtered);
  });

  // 7. GET /user/:id (Get User by ID)

  app.get("/user/:id", (req, res) => {
    const users = readUsers();
    const { id } = req.params;

    const user = users.find((u) => u.id === id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  });

  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
});
