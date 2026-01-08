import app from "./app";
import "dotenv/config";
import { connectDB } from "./config/db";

const PORT = Number(process.env.PORT) || 5000;

(async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🌿 HabitFlow API is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
})();