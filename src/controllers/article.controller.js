
const articleService = require('../services/article.service');

const {
    articleSchema,
    updateArticleSchema
} = require('../validation/article.validation');

// 1. CREATE ARTICLE
const postArticle = async (req, res, next) => {
    try {
        const { error, value } = articleSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                message: error.details[0].message
            });
        }

        const article = await articleService.createArticle(
            value,
            req.user.userId
        );

        return res.status(201).json({
            message: 'Article created successfully',
            data: article
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Article slug already exists'
            });
        }

        next(error);
    }
};

// 2. GET ALL ARTICLES
const getAllArticles = async (req, res, next) => {
    try {
        const articles = await articleService.getAllArticles();

        return res.status(200).json({
            message: 'Articles retrieved successfully',
            count: articles.length,
            data: articles
        });

    } catch (error) {
        next(error);
    }
};

// 3. GET SINGLE ARTICLE
const getArticle = async (req, res, next) => {
    try {
        const article = await articleService.getArticleById(
            req.params.id
        );

        return res.status(200).json({
            message: 'Article retrieved successfully',
            data: article
        });

    } catch (error) {
        next(error);
    }
};

// 4. UPDATE ARTICLE
const updateArticle = async (req, res, next) => {
    try {
        const { error, value } = updateArticleSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                message: error.details[0].message
            });
        }

        const article = await articleService.updateArticle(
            req.params.id,
            value,
            req.user.userId
        );

        return res.status(200).json({
            message: 'Article updated successfully',
            data: article
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Article slug already exists'
            });
        }

        next(error);
    }
};

// 5. DELETE ARTICLE
const deleteArticle = async (req, res, next) => {
    try {
        await articleService.deleteArticle(
            req.params.id,
            req.user.userId
        );

        return res.status(200).json({
            message: 'Article deleted successfully'
        });

    } catch (error) {
        next(error);
    }
};

// 6. SEARCH ARTICLES
const searchArticles = async (req, res, next) => {
    try {
        const { q } = req.query;

        if (!q || !q.trim()) {
            return res.status(400).json({
                message: 'Please provide a search keyword'
            });
        }

        const articles = await articleService.searchArticles(q);

        return res.status(200).json({
            message: 'Search results retrieved successfully',
            count: articles.length,
            data: articles
        });

    } catch (error) {
        next(error);
    }
};

// EXPORT CONTROLLERS
module.exports = {
    postArticle,
    getAllArticles,
    getArticle,
    updateArticle,
    deleteArticle,
    searchArticles
};
