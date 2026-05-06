// server.js

const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/bookstore")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Book Schema
const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: String,
    price: {
        type: Number,
        required: true,
        min: 1
    },
    category: String,
    stock: Number
});

// Book Model
const Book = mongoose.model("Book", bookSchema);



// ======================
// 1. Add New Book
// ======================
app.post("/books", async (req, res) => {
    try {
        const book = new Book(req.body);
        await book.save();

        res.status(201).json({
            message: "Book Added Successfully",
            data: book
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});



// ======================
// 2. Get All Books
// ======================
app.get("/books", async (req, res) => {
    try {
        const books = await Book.find();

        res.status(200).json(books);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});



// ======================
// 3. Get Single Book By ID
// ======================
app.get("/books/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book Not Found"
            });
        }

        res.status(200).json(book);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});



// ======================
// 4. Update Book
// ======================
app.put("/books/:id", async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedBook) {
            return res.status(404).json({
                message: "Book Not Found"
            });
        }

        res.status(200).json({
            message: "Book Updated Successfully",
            data: updatedBook
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});



// ======================
// 5. Delete Book
// ======================
app.delete("/books/:id", async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        if (!deletedBook) {
            return res.status(404).json({
                message: "Book Not Found"
            });
        }

        res.status(200).json({
            message: "Book Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});



// Server Start
app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});