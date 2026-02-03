require('dotenv').config();
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const api = require('./utils/api');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Language and environment variables middleware
app.use((req, res, next) => {
  // Get language from cookie, query param, or default to Vietnamese
  const lang = req.query.lang || req.cookies.lang || 'vi';
  
  // Set language cookie if not set or changed
  if (!req.cookies.lang || req.cookies.lang !== lang) {
    res.cookie('lang', lang, { maxAge: 365 * 24 * 60 * 60 * 1000 }); // 1 year
  }
  
  // Make language and environment variables available to all views
  res.locals.lang = lang;
  res.locals.siteName = process.env.SITE_NAME || 'Verbum Dei';
  res.locals.siteTagline = lang === 'en' 
    ? (process.env.SITE_TAGLINE_EN || 'Daily Word of God')
    : (process.env.SITE_TAGLINE_VI || 'Lời Chúa Hằng Ngày');
  res.locals.siteUrl = process.env.SITE_URL || 'https://verbumdei.io.vn';
  res.locals.supportEmail = process.env.SUPPORT_EMAIL || 'support@verbumdei.io.vn';
  res.locals.iosAppUrl = process.env.IOS_APP_STORE_URL || '#';
  res.locals.androidAppUrl = process.env.ANDROID_PLAY_STORE_URL || '#';
  next();
});

// Routes

// Home page
app.get('/', async (req, res) => {
  try {
    const articles = await api.getLatestArticles(6);
    res.render('index', {
      title: 'Trang chủ',
      articles: articles,
      error: articles.length === 0 ? 'Không thể tải tin tức. Vui lòng thử lại sau.' : null,
    });
  } catch (error) {
    console.error('Error rendering home page:', error);
    res.render('index', {
      title: 'Trang chủ',
      articles: [],
      error: 'Đã xảy ra lỗi khi tải trang.',
    });
  }
});

// Article detail page
app.get('/article/:id', async (req, res) => {
  try {
    const articleId = req.params.id;
    const article = await api.getArticleById(articleId);
    
    if (!article) {
      return res.status(404).render('article', {
        title: 'Không tìm thấy bài viết',
        article: null,
        relatedArticles: [],
        error: 'Bài viết không tồn tại hoặc đã bị xóa.',
      });
    }

    // Fetch related articles
    const relatedArticles = await api.getRelatedArticles(articleId);

    res.render('article', {
      title: article.title || 'Bài viết',
      article: article,
      relatedArticles: relatedArticles.slice(0, 3), // Show max 3 related articles
      error: null,
    });
  } catch (error) {
    console.error('Error rendering article page:', error);
    res.status(500).render('article', {
      title: 'Lỗi',
      article: null,
      relatedArticles: [],
      error: 'Đã xảy ra lỗi khi tải bài viết.',
    });
  }
});

// Delete account page
app.get('/delete-account', (req, res) => {
  res.render('delete-account', {
    title: 'Xóa Tài Khoản',
  });
});

// Account management page
app.get('/account', (req, res) => {
  res.render('account', {
    title: 'Quản Lý Tài Khoản',
  });
});

// Support and Privacy page
app.get('/support', (req, res) => {
  res.render('support', {
    title: 'Hỗ trợ & Chính sách bảo mật',
  });
});

// Privacy policy redirect (for Apple compliance)
app.get('/privacy', (req, res) => {
  res.redirect('/support');
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Không tìm thấy trang',
    message: 'Trang bạn đang tìm kiếm không tồn tại.',
    statusCode: 404,
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).render('error', {
    title: 'Lỗi máy chủ',
    message: 'Đã xảy ra lỗi. Vui lòng thử lại sau.',
    statusCode: 500,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Verbum Dei website running on http://localhost:${PORT}`);
  console.log(`📡 API Base URL: ${process.env.API_BASE_URL}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
});

module.exports = app;
