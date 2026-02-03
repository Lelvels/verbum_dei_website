# Verbum Dei Website

Official promotional website for the Verbum Dei mobile application - "Lời Chúa Hằng Ngày"

## Features

- 🏠 **Home Page**: Hero section with app download buttons and latest news articles
- 📰 **Article Detail**: Full article view with related articles
- 🛡️ **Support & Privacy**: Apple App Store compliant support page with account deletion instructions
- 📱 **Responsive Design**: Mobile-first design with Tailwind CSS
- 🚀 **Server-Side Rendering**: Fast page loads with EJS templates
- 🔌 **API Integration**: Dynamic content from Verbum Dei API

## Tech Stack

- **Runtime**: Node.js v22.18
- **Framework**: Express.js
- **Templating**: EJS (Embedded JavaScript)
- **Styling**: Tailwind CSS (CDN)
- **HTTP Client**: Axios
- **Environment**: dotenv

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd verbum_dei_website
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:

```bash
cp .env.example .env
```

4. Update `.env` with your actual values:

- `SUPPORT_EMAIL`: Your support email address
- `IOS_APP_STORE_URL`: Your iOS App Store URL
- `ANDROID_PLAY_STORE_URL`: Your Google Play Store URL
- `API_BASE_URL`: API base URL (default: https://verbumdei.io.vn)

## Development

Start the development server with auto-reload:

```bash
npm run dev
```

The website will be available at `http://localhost:3000`

## Production

Start the production server:

```bash
npm start
```

## CPanel Deployment

1. Upload all files to your CPanel hosting
2. Ensure Node.js v22.18 is selected in CPanel
3. Set `app.js` as the entry point
4. Configure environment variables in CPanel
5. Install dependencies: `npm install`
6. Start the application

## Project Structure

```
verbum_dei_website/
├── app.js                 # Express server entry point
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables (gitignored)
├── .env.example           # Environment template
├── public/                # Static assets
│   └── css/
│       └── custom.css     # Custom styles
├── views/                 # EJS templates
│   ├── partials/
│   │   ├── header.ejs     # Reusable header
│   │   └── footer.ejs     # Reusable footer
│   ├── index.ejs          # Home page
│   ├── article.ejs        # Article detail page
│   ├── support.ejs        # Support & Privacy page
│   └── error.ejs          # Error page
└── utils/
    └── api.js             # API client utilities
```

## API Endpoints Used

- `GET /articles?page=1&limit=6` - Fetch latest articles
- `GET /articles/:id` - Fetch single article
- `GET /articles/:id/related` - Fetch related articles

## Routes

- `/` - Home page
- `/article/:id` - Article detail page
- `/support` - Support and privacy policy page
- `/privacy` - Redirects to `/support`

## Environment Variables

| Variable                 | Description           | Default                 |
| ------------------------ | --------------------- | ----------------------- |
| `PORT`                   | Server port           | 3000                    |
| `NODE_ENV`               | Environment mode      | development             |
| `API_BASE_URL`           | API base URL          | https://verbumdei.io.vn |
| `SUPPORT_EMAIL`          | Support email         | support@verbumdei.io.vn |
| `IOS_APP_STORE_URL`      | iOS App Store URL     | #                       |
| `ANDROID_PLAY_STORE_URL` | Google Play Store URL | #                       |
| `SITE_NAME`              | Site name             | Verbum Dei              |
| `SITE_TAGLINE`           | Site tagline          | Lời Chúa Hằng Ngày      |
| `SITE_URL`               | Site URL              | https://verbumdei.io.vn |

## License

All rights reserved.

## Support

For support, email: support@verbumdei.io.vn
