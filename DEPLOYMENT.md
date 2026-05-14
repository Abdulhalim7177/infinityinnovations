# Shared Hosting Deployment Guide

## Requirements
- PHP 8.3+
- MySQL/MariaDB or SQLite
- Composer
- Node.js 18+ (for build only, not runtime)

## Pre-Deployment Steps

### 1. Environment Configuration (.env)
```bash
APP_NAME="Your App"
APP_ENV=production
APP_KEY=base64:YOUR_GENERATED_KEY_HERE
APP_DEBUG=false
APP_URL=https://yourdomain.com

DB_CONNECTION=mysql
DB_HOST=your_host
DB_PORT=3306
DB_DATABASE=your_database
DB_USERNAME=your_username
DB_PASSWORD=your_password

SESSION_DRIVER=database
QUEUE_CONNECTION=database
CACHE_STORE=database
```

Generate APP_KEY: `php artisan key:generate --show`

### 2. Build Frontend Assets
```bash
npm install
npm run build
```

### 3. Create Storage Symbolic Link
```bash
php artisan storage:link
```

### 4. Run Migrations
```bash
php artisan migrate --force
```

### 5. Optimize for Production
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## File Structure for Upload

Upload these directories (excluding what's in .gitignore):
- `app/`
- `bootstrap/`
- `config/`
- `database/` (migrations only, not database.sqlite)
- `public/` (built assets)
- `resources/` (views and built JS/CSS)
- `routes/`
- `vendor/` (after composer install)

Exclude these:
- `node_modules/`
- `.env` (create separately on server)
- `storage/*.key`
- `tests/`

## Shared Hosting Specific Configuration

### Document Root
Point your domain's document root to the `public/` directory.

### PHP Configuration
Most shared hosts need these settings in `.htaccess`:
```apache
<IfModule mod_php8.c>
    php_value upload_max_filesize 32M
    php_value post_max_size 32M
    php_value memory_limit 256M
    php_value max_execution_time 300
    php_value opcache.enable 1
    php_value opcache.memory_consumption 128
    php_value opcache.max_accelerated_files 4000
    php_value opcache.revalidate_freq 60
</IfModule>
```

### Cron Jobs (for queue workers)
Set up a cron job for scheduled tasks:
```bash
* * * * * cd /path/to/project && php artisan schedule:run >> /dev/null 2>&1
```

## Database Seeding (Optional)
```bash
php artisan db:seed --force
```

## Troubleshooting

### Common Issues:
1. **Permission denied** - Ensure storage/ and bootstrap/cache/ are writable (755 or 775)
2. **Class not found** - Run `composer install --no-dev` on server
3. **White screen** - Check .env file and run `php artisan config:cache`
4. **Assets not loading** - Verify public/build/ contains compiled assets

### Clear Caches if Issues Persist:
```bash
php artisan optimize:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear
```