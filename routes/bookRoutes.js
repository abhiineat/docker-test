// routes/bookRoutes.js
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

router.get('/', bookController.getAllBooks);
router.get('/:id', bookController.getSingleBook);
router.post('/', bookController.createNewBook);
router.put('/:id', bookController.updateBookDetails);
router.delete('/:id', bookController.deleteBookById);

module.exports = router;
