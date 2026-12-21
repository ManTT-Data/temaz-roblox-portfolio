# Temaz — Roblox 3D Animation Portfolio

A Roblox Studio–inspired portfolio website showcasing **Temaz**, a 3D Animator & Creative Storyteller specializing in vertical Roblox-style animated stories for YouTube Shorts and TikTok (Blender + Roblox Studio).

## Featured Video Samples (9:16 Vertical Shorts)

1. **Parents Can't Say NO** (`perfect_parent` / `videos/perfect_parents.mp4`) — Mystery
2. **Never Turn SEVEN** (`stolen_birthday` / `videos/stolen_birthdays.mp4`) — Mystery
3. **The Fourth BADGE** (`the_fourth_badge` / `videos/the_fourth_badge.mp4`) — Action
4. **Obey The SIGN** (`obey_the_sign` / `videos/obey_the_sign.mp4`) — Disaster
5. **The LAST Chair** (`the_last_chair` / `videos/the_last_chair.mp4`) — Suspense

All 5 videos are encoded as web-optimized 720×1280 H.264 MP4s with `+faststart` for instant streaming and stay well under GitHub's 100 MB per-file limit (~15–22 MB each).

## Local Preview

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Deploy to GitHub & Vercel

Run the included script from this folder:

```powershell
.\deploy.ps1
```

Or manually:

```powershell
gh repo create temaz-roblox-portfolio --public --source=. --remote=origin --push
npx vercel --prod
```
