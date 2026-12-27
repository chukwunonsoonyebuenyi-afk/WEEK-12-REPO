const Joi = require('joi');

// Create article validation
const articleSchema = Joi.object({
    title: Joi.string().min(5).max(120).required(),
    slug: Joi.string()
        .lowercase()
        .pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
        .required(),
    excerpt: Joi.string().max(250).required(),
    content: Joi.string().min(20).required(),
    author: Joi.string().default('Guest'),
    category: Joi.string().valid(
        'Technology',
        'Programming',
        'Education',
        'Business',
        'Lifestyle'
    ),
    tags: Joi.array().items(Joi.string()),
    status: Joi.string().valid('Draft', 'Published', 'Archived'),
    readTime: Joi.number().integer().min(1),
    likes: Joi.number().integer().min(0)
});

// Update article validation
const updateArticleSchema = Joi.object({
    title: Joi.string().min(5).max(120),
    slug: Joi.string()
        .lowercase()
        .pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    excerpt: Joi.string().max(250),
    content: Joi.string().min(20),
    author: Joi.string(),
    category: Joi.string().valid(
        'Technology',
        'Programming',
        'Education',
        'Business',
        'Lifestyle'
    ),
    tags: Joi.array().items(Joi.string()),
    status: Joi.string().valid('Draft', 'Published', 'Archived'),
    readTime: Joi.number().integer().min(1),
    likes: Joi.number().integer().min(0)
}).min(1);

module.exports = {
    articleSchema,
    updateArticleSchema
};