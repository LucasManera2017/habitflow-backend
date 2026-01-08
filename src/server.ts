import { app } from "./app.ts";
import "dotenv/config";
import { connectDB } from "./config/db.ts";

const PORT = Number(process.env.PORT) || 5000;

connectDB().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🌿 HabitFlow API is running on http://0.0.0.0:${PORT}`);
  });
});
