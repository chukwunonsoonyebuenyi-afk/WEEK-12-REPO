
const ArticleModel = require('../models/article.model');
const mongoose = require('mongoose');

// CREATE ARTICLE
const createArticle = async (articleData, userId) => {
    return await ArticleModel.create({
        ...articleData,
        userId
    });
};

// GET ALL ARTICLES
const getAllArticles = async () => {
    return await ArticleModel.find();
};

// GET SINGLE ARTICLE
const getArticleById = async (id) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        const error = new Error('Invalid article ID');
        error.statusCode = 400;
        throw error;
    }

    const article = await ArticleModel.findById(id);

    if (!article) {
        const error = new Error('Article not found');
        error.statusCode = 404;
        throw error;
    }

    return article;
};

// UPDATE ARTICLE
const updateArticle = async (id, articleData, userId) => {
    const article = await getArticleById(id);

    if (article.userId.toString() !== userId.toString()) {
        const error = new Error('You are not allowed to edit this article');
        error.statusCode = 403;
        throw error;
    }

    return await ArticleModel.findByIdAndUpdate(
        id,
        articleData,
        {
            new: true,
            runValidators: true
        }
    );
};

// DELETE ARTICLE
const deleteArticle = async (id, userId) => {
    const article = await getArticleById(id);

    if (article.userId.toString() !== userId.toString()) {
        const error = new Error('You are not allowed to delete this article');
        error.statusCode = 403;
        throw error;
    }

    await ArticleModel.findByIdAndDelete(id);

    return article;
};

// SEARCH ARTICLES
const searchArticles = async (keyword) => {
    return await ArticleModel.find({
        $text: {
            $search: keyword.trim()
        }
    });
};

module.exports = {
    createArticle,
    getAllArticles,
    getArticleById,
    updateArticle,
    deleteArticle,
    searchArticles
};
