#!/bin/bash

# Configuration
PROJECT_NAME="infinityinnovations"
DEPLOY_DIR="dist_shared"
PUBLIC_HTML_NAME="public_html" # Change to 'public' or whatever your host uses

echo "🚀 Preparing deployment package for shared hosting..."

# 1. Build assets locally
echo "📦 Building assets..."
npm run build

# 2. Create clean distribution directory
echo "📂 Creating distribution directory..."
rm -rf $DEPLOY_DIR
mkdir -p $DEPLOY_DIR

# 3. Copy application files (excluding development clutter)
echo "📂 Copying application files..."
rsync -av --progress . $DEPLOY_DIR --exclude .git --exclude node_modules --exclude $DEPLOY_DIR --exclude .env --exclude storage/framework/cache/data/* --exclude storage/framework/sessions/* --exclude storage/framework/views/* --exclude storage/logs/*

# 4. Handle public directory restructure
echo "📂 Restructuring public directory for shared hosting..."
mv $DEPLOY_DIR/public $DEPLOY_DIR/$PUBLIC_HTML_NAME

# 5. Instructions for Setup
echo "📝 Deployment files prepared in '$DEPLOY_DIR'."
echo "   Since we updated bootstrap/app.php, the app will automatically detect '$PUBLIC_HTML_NAME'."

# 6. Create storage link (Optional/Helper)
echo "🔗 Note: We have added a web-based artisan runner for your convenience."
echo "   After uploading, you can run migrations and create the storage link by:"
echo "   1. Logging into the admin dashboard."
echo "   2. Sending a POST request to /admin/system/command with 'command=migrate' or 'command=storage-link'."

echo "✅ Preparation complete! Upload the contents of '$DEPLOY_DIR' to your server."
echo "   - The files inside '$DEPLOY_DIR' should be uploaded to your hosting root (usually /home/username/)."
echo "   - This will place '$PUBLIC_HTML_NAME' and the Laravel core folders (app, vendor, etc.) in the correct locations."

