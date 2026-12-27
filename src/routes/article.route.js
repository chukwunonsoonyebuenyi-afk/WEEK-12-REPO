
const express = require('express');

const router = express.Router();

const requireAuth = require('../middlewares/requireAuth');

const {
    postArticle,
    getAllArticles,
    getArticle,
    updateArticle,
    deleteArticle,
    searchArticles
} = require('../controllers/article.controller');

// Create article
router.post('/', requireAuth, postArticle);

// Get all articles
router.get('/', requireAuth, getAllArticles);

// Search articles
router.get('/search', requireAuth, searchArticles);

// Get one article
router.get('/:id', requireAuth, getArticle);

// Update article
router.put('/:id', requireAuth, updateArticle);

// Delete article
router.delete('/:id', requireAuth, deleteArticle);

module.exports = router;
