// controllers/bookController.js
const Book = require('../models/bookModels.js');

const getAllBooks = async (req, res) => {
  const books = await Book.getBooks();
  res.json(books);
};

const getSingleBook = async (req, res) => {
  const { id } = req.params;
  const book = await Book.getBookById(id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
};

const createNewBook = async (req, res) => {
  const { title, author, year_published, genre } = req.body;
  const book = await Book.createBook(title, author, year_published, genre);
  res.status(201).json(book);
};

const updateBookDetails = async (req, res) => {
  const { id } = req.params;
  const { title, author, year_published, genre } = req.body;
  const book = await Book.updateBook(id, title, author, year_published, genre);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
};

const deleteBookById = async (req, res) => {
  const { id } = req.params;
  const book = await Book.deleteBook(id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
};

module.exports = { getAllBooks, getSingleBook, createNewBook, updateBookDetails, deleteBookById };
