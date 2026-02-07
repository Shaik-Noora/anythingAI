require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes");

const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express();
connectDB();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));


app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    message: err.message || "Server Error"
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
