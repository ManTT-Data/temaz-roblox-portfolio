param(
  [string]$RepoName = "temaz-roblox-portfolio",
  [switch]$Private
)

$ErrorActionPreference = "Stop"

Write-Host "==> Checking GitHub CLI auth..." -ForegroundColor Cyan
gh auth status
if ($LASTEXITCODE -ne 0) {
  Write-Host "Please sign in to GitHub first: gh auth login" -ForegroundColor Yellow
  exit 1
}

$visibility = if ($Private) { "--private" } else { "--public" }

$existingRemote = git remote get-url origin 2>$null
if (-not $existingRemote) {
  Write-Host "==> Creating GitHub repository '$RepoName' and pushing..." -ForegroundColor Cyan
  gh repo create $RepoName $visibility --source=. --remote=origin --push
} else {
  Write-Host "==> Pushing latest commits to $existingRemote..." -ForegroundColor Cyan
  git push -u origin main
}

Write-Host "==> Deploying to Vercel (production)..." -ForegroundColor Green
npx --yes vercel --prod --yes
