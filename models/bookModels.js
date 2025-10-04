
const pool = require('../db'); 

const getBooks = async () => {
  const result = await pool.query('SELECT * FROM books ORDER BY id ASC');
  return result.rows;
};

const getBookById = async (id) => {
  const result = await pool.query('SELECT * FROM books WHERE id=$1', [id]);
  return result.rows[0];
};

const createBook = async (title, author, year_published, genre) => {
  const result = await pool.query(
    'INSERT INTO books (title, author, year_published, genre) VALUES ($1, $2, $3, $4) RETURNING *',
    [title, author, year_published, genre]
  );
  return result.rows[0];
};

const updateBook = async (id, title, author, year_published, genre) => {
  const result = await pool.query(
    'UPDATE books SET title=$1, author=$2, year_published=$3, genre=$4 WHERE id=$5 RETURNING *',
    [title, author, year_published, genre, id]
  );
  return result.rows[0];
};

const deleteBook = async (id) => {
  const result = await pool.query('DELETE FROM books WHERE id=$1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = { getBooks, getBookById, createBook, updateBook, deleteBook };
