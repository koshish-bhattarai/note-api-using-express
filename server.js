import config from "./src/config/index.js";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";

async function start() {
  await connectDB();

  const server = app.listen(config.port, () => {
    console.log(`Server running on http://localhost:${config.port}`);
  });

  // Handle server shutdown gracefully
  process.on("SIGTERM", () => {
    console.log("SIGTERM received, closing server...");
    server.close(() => process.exit(0));
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
