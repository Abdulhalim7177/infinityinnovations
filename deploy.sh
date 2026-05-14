#!/bin/bash

# Deployment Preparation Script
# Run this script before uploading to shared hosting

echo "Starting deployment preparation..."

# 1. Build frontend assets
echo "Building frontend assets..."
npm run build

if [ $? -ne 0 ]; then
    echo "Error: Build failed"
    exit 1
fi

# 2. Install production dependencies
echo "Installing production dependencies..."
composer install --no-dev --optimize-autoloader

if [ $? -ne 0 ]; then
    echo "Error: Composer install failed"
    exit 1
fi

# 3. Clear and cache configs
echo "Caching configurations..."
php artisan config:cache
php artisan route:cache
php artisan view:cache

# 4. Create optimized autoloader
composer dump-autoload --optimize

echo "Deployment preparation complete!"
echo ""
echo "Next steps:"
echo "1. Upload all files except node_modules/, tests/, and database.sqlite"
echo "2. Copy .env.production to .env on server and update values"
echo "3. Run 'php artisan migrate --force' on server"
echo "4. Ensure storage/ and bootstrap/cache/ are writable"