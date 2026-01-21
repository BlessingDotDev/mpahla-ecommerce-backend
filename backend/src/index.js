import dotenv from 'dotenv';
import connectoDB from './config/database.js';
import app from './app.js';

dotenv.config({
  path: './.env'
});

const startServer = async () => {
  try {
    await connectoDB();

    app.on("error", (err) => {
      console.error("Server error:", err);
    });

    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
    
  } catch (error) {
    console.error("Failed to start server:", error);
  }
}

startServer();
