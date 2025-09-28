import dotenv from "dotenv";
import mongoose from "mongoose";
import app from "./app";

import * as colors from "colors";

dotenv.config();

const PORT = process.env.PORT || 5000;
const MongoUri = process.env.DATABASE as string;

mongoose
  .connect(MongoUri)
  .then(() => {
    console.log(colors.green.bold("✅ MongoDB connected successfully"));
    app.listen(PORT, () => {
      console.log(colors.cyan.bold(`🚀 Server is running at port ${PORT}`));
    });
  })
  .catch((err) => {
    console.error(colors.red("❌ MongoDB connection failed:"), err);
  });
