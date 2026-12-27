const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 5,
        maxlength: 120
    },

    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    excerpt: {
        type: String,
        required: true,
        maxlength: 250
    },

    content: {
        type: String,
        required: true,
        minlength: 20
    },

    author: {
        type: String,
        required: true,
        default: 'Guest'
    },

    category: {
        type: String,
        enum: [
            'Technology',
            'Programming',
            'Education',
            'Business',
            'Lifestyle'
        ],
        default: 'Technology'
    },

    tags: {
        type: [String],
        default: []
    },

    status: {
        type: String,
        enum: ['Draft', 'Published', 'Archived'],
        default: 'Draft'
    },

    readTime: {
        type: Number,
        default: 5,
        min: 1
    },

    likes: {
        type: Number,
        default: 0,
        min: 0
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, { timestamps: true });

// Text index for article search
articleSchema.index({
    title: "text",
    content: "text"
});

const ArticleModel = mongoose.model('Article', articleSchema);

module.exports = ArticleModel;