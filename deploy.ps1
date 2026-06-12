$VERSION = "1.0.0"
$ARTIFACTORY_URL = "artifactory.local" # Replace with actual URL
$IMAGE_NAME = "marketplace-backend"
$REGISTRY_PATH = "$ARTIFACTORY_URL/marketplace/backend"

Write-Host "🚀 Starting Deployment Flow for v$VERSION..." -ForegroundColor Cyan

# 1. Build
Write-Host "🏗️  Building Docker Image..." -ForegroundColor Yellow
docker build -t "$IMAGE_NAME:$VERSION" ./backend

# 2. Tag
Write-Host "🏷️  Tagging Image for Artifactory..." -ForegroundColor Yellow
docker tag "$IMAGE_NAME:$VERSION" "$REGISTRY_PATH:$VERSION"

# 3. Push
Write-Host "📤 Pushing Image to Artifactory..." -ForegroundColor Yellow
Write-Host "   Target: $REGISTRY_PATH:$VERSION" -ForegroundColor Gray
# docker push "$REGISTRY_PATH:$VERSION" # Uncomment to push

Write-Host "✅ Deployment Artifacts Prepared." -ForegroundColor Green
Write-Host "To deploy, use: docker-compose up -d" -ForegroundColor Green
