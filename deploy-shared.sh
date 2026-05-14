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

# 5. Update index.php paths
echo "📝 Updating $PUBLIC_HTML_NAME/index.php paths..."
# Since all files will be in the root of the hosting account:
# Application files in / (or a subdirectory)
# Public files in /public_html
# We assume the user uploads $DEPLOY_DIR contents to the root.
# So $PUBLIC_HTML_NAME/index.php needs to look one level up for vendor and bootstrap.

sed -i "s|__DIR__.'/../vendor/autoload.php'|__DIR__.'/../vendor/autoload.php'|g" $DEPLOY_DIR/$PUBLIC_HTML_NAME/index.php
sed -i "s|__DIR__.'/../bootstrap/app.php'|__DIR__.'/../bootstrap/app.php'|g" $DEPLOY_DIR/$PUBLIC_HTML_NAME/index.php

# If the user wants to put app files in a subfolder and public in public_html:
# Let's add a note or make it configurable. For now, we assume root deployment.

# 6. Create storage link (Optional/Helper)
echo "🔗 Note: You may need to run 'php artisan storage:link' on the server or create the symlink manually."

echo "✅ Preparation complete! Upload the contents of '$DEPLOY_DIR' to your server."
echo "   - Contents of '$DEPLOY_DIR/$PUBLIC_HTML_NAME' should go into your server's '$PUBLIC_HTML_NAME'."
echo "   - Everything else should go into the directory above '$PUBLIC_HTML_NAME' or the root as per your host's layout."
