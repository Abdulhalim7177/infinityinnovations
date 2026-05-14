# Shared Hosting Deployment Guide

This project is configured to be easily deployable on shared hosting environments (like Bluehost, HostGator, Namecheap, etc.) where you typically have a `public_html` folder and limited terminal access.

## Pre-deployment Steps

1.  **Local Build**:
    Run the provided deployment script to prepare your files:
    ```bash
    bash deploy-shared.sh
    ```
    This will:
    - Run `npm run build` to compile your React assets.
    - Create a `dist_shared` directory.
    - Rename `public/` to `public_html/` (or your host's equivalent).
    - Update paths in `index.php`.

2.  **Environment File**:
    Create a `.env` file on your server (or copy `.env.example` and update it) with:
    - `APP_ENV=production`
    - `APP_DEBUG=false`
    - `APP_URL=https://yourdomain.com`
    - Your production Database, Mail, and other credentials.

## Deployment Process

1.  **Upload Files**:
    Using FTP or File Manager, upload the **contents** of the `dist_shared` directory to your server's root directory.
    - The `public_html` folder contents should merge with your server's `public_html`.
    - All other folders (`app`, `bootstrap`, `config`, `database`, `resources`, `routes`, `vendor`, `storage`) should be placed in the directory **above** `public_html`.

2.  **Permissions**:
    Ensure the `storage` and `bootstrap/cache` directories are writable by the web server (usually permission `755` or `775`).

3.  **Storage Link**:
    If your host supports SSH, run:
    ```bash
    php artisan storage:link
    ```
    If not, you can create a temporary route in `routes/web.php` to run it:
    ```php
    Route::get('/setup-storage', function () {
        Artisan::call('storage:link');
        return 'Storage link created';
    });
    ```

## Post-deployment Maintenance

### Queues (Cron Job)
Shared hosting doesn't support persistent processes like `php artisan queue:work`. Instead, set up a Cron job in your hosting panel to run every minute:
```bash
* * * * * cd /path-to-your-app && php artisan queue:work --stop-when-empty > /dev/null 2>&1
```

### Task Scheduling
To enable Laravel's scheduler, add this Cron job:
```bash
* * * * * cd /path-to-your-app && php artisan schedule:run >> /dev/null 2>&1
```

## Troubleshooting

- **403 Forbidden**: Check permissions of `public_html/index.php`.
- **500 Internal Server Error**: Check `storage/logs/laravel.log` for errors. Ensure the PHP version matches the requirement in `composer.json` (PHP 8.3+).
- **Vite Assets Not Loading**: Ensure `ASSET_URL` in `.env` is correct or left blank if assets are in the default location.
