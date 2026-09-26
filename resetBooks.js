import mongoose from "mongoose";
import dotenv from "dotenv";
import Book from "./models/Book.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");

    // Delete all books
    await Book.deleteMany({});
    console.log("All books deleted");

    mongoose.disconnect();
  })
  .catch(err => console.log(err));
