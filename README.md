# Temaz — Roblox 3D Animation Portfolio

A Roblox Studio–inspired portfolio website showcasing **Temaz**, a 3D Animator & Creative Storyteller specializing in vertical Roblox-style animated stories for YouTube Shorts and TikTok (Blender + Roblox Studio).

## Game Trailer (16:9)

**LAST WAVE** (`videos/last_wave_trailer.mp4`, 0:47, 1920×1080) — `/#trailer`

A self-initiated concept trailer for an original tower defense / RTS game idea, built in Blender 5 (EEVEE). It is not a released game or client work. Text, highlights and chapter times live in `TRAILER` in `scripts/data.js`.

## Featured Video Samples (9:16 Vertical Shorts)

1. **One Second FREEZE** (`one_second_freeze` / `videos/one_second_freeze.mp4`) — Action (`/#action`)
2. **Parents Can't Say NO** (`perfect_parent` / `videos/perfect_parents.mp4`) — Mystery (`/#mystery`)
3. **Never Turn SEVEN** (`stolen_birthday` / `videos/stolen_birthdays.mp4`) — Mystery (`/#mystery`)
4. **The Fourth BADGE** (`the_fourth_badge` / `videos/the_fourth_badge.mp4`) — Action (`/#action`)
5. **The LAST Chair** (`the_last_chair` / `videos/the_last_chair.mp4`) — Suspense (`/#suspense`)
6. **Don't Answer the Upstairs Knock** (`upstairs_knock` / `videos/upstairs_knock.mp4`) — Horror (`/#horror`)

All 6 Shorts are encoded as web-optimized 720×1280 H.264 MP4s with `+faststart` for instant streaming and stay well under GitHub's 100 MB per-file limit (~7–22 MB each).

### Shareable Genre Links

- Game trailer: `/#trailer`
- All Shorts: `/#showcase`
- Action: `/#action`
- Mystery: `/#mystery`
- Suspense: `/#suspense`
- Horror: `/#horror`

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
