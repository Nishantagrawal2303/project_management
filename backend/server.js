const dotenv = require("dotenv");
const express = require("express");

const connectDB = require("./config/db");

dotenv.config();
const app = express();
app.use(express.json());


connectDB();

const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");

app.use("/auth", authRoutes);
app.use("/projects", projectRoutes);

app.get("/", (req, res) => {
  res.send("server chl raha hai");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// admin token
// Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MzJhZmY1MTM1YzFmNGUyMzYyNDY4YiIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc2NDkzMDA5NiwiZXhwIjoxNzY0OTMzNjk2fQ.a-Mt4vsOr1BpXowclUMpnKEN9tykjQ8ltsS2h5ukvjU

// manager token
// Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MzJiMDk2M2UwZjVkMTIwOTRiZmUxOSIsInJvbGUiOiJtYW5hZ2VyIiwiaWF0IjoxNzY0OTMyMTE3LCJleHAiOjE3NjQ5MzU3MTd9.xvN6qMduVqAMA7dNvym7PpQr1vTvqZ3rG3Napb9kypE

// user token
// bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MzJiMGEzM2UwZjVkMTIwOTRiZmUxYyIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY0OTMyNjcxLCJleHAiOjE3NjQ5MzYyNzF9.CAZ7CWGvpB0IPy7RYIWbHO8HXtZPxWI-3B_dmut6fLI