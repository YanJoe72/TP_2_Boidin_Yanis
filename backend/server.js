const express = require("express");
const userRoutes = require("./routes/users");

const app = express();
const PORT = 3001;

app.use(express.json());
app.use("/api/users", userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
