# TheeSIM Video Ads

Video ad creation for TheeSIM with two approaches:
1. **Veo 3.1 Workflow** - AI-generated ads by cloning competitor videos
2. **Remotion Standalone** - Custom-designed branded video ads

## Project Structure

```
theesim-ads/
├── theesim_ads.py              # Veo 3.1 cloning workflow
├── remotion/                   # Remotion video compositions
│   ├── src/
│   │   ├── Root.tsx            # Composition registry
│   │   ├── VideoAdComposition.tsx   # Post-production for Veo videos
│   │   └── ShareExperienceAd.tsx    # Standalone branded ad (16:9)
│   └── public/                 # Assets (images, audio)
├── brand_guidelines/
│   ├── logos/theesim_logo.png
│   ├── photos/Video_End_Image.png
│   └── screenshots/app_home.png
├── sessions/                   # Veo workflow sessions
└── Input/                      # Competitor videos for cloning
```

---

## Part 1: Veo 3.1 Workflow (Competitor Cloning)

Clone competitor video ads using AI video generation + Remotion post-production.

### Quick Start

```bash
source .venv/bin/activate

# Step 1: Process competitor video → creates clone prompt
python theesim_ads.py process Input/input-ad.mp4

# Step 2: Edit the prompt
# Edit: sessions/[session_id]/prompts/clone_ad.txt

# Step 3: Generate video
python theesim_ads.py generate sessions/[session_id]/prompts/clone_ad.txt
```

### Workflow

```
Input Video → Transcribe → Create Clone Prompt → Edit Prompt → Veo 3.1 → Remotion Post-Production
```

1. **Process**: Extracts audio, transcribes with Whisper, creates editable prompt
2. **Edit**: Customize the Veo prompt and text overlays
3. **Generate**: Veo 3.1 creates video → Remotion adds text, phone mockup, logo, end card

### Commands

```bash
python theesim_ads.py process <video>    # Process competitor video
python theesim_ads.py generate <prompt>  # Generate from prompt
python theesim_ads.py list               # List sessions
```

### Prompt File Format

- **VEO 3.1 PROMPT**: What Veo generates (no text - added in post)
- **TEXT OVERLAYS**: Text added via Remotion with timing and animations
- **JSON CONFIG**: Machine-readable config for the script

### Notes

- Veo 3.1 max duration: 8 seconds
- Competitor brands auto-replaced with "the eSIM"
- End card adds 2.5 seconds to final video
- Output: 9:16 vertical (TikTok/Reels style)

---

## Part 2: Remotion Standalone (Custom Ads)

Custom-designed video ads built entirely in Remotion/React.

### Quick Start

```bash
cd remotion
npm install
npm start           # Preview in Remotion Studio
npm run build       # Render to MP4
```

### Available Compositions

| Composition | Description | Aspect Ratio |
|-------------|-------------|--------------|
| `VideoAd` | Post-production overlay for Veo videos | 9:16 (vertical) |
| `ShareExperienceAd` | Standalone "Share Your Experience" ad | 16:9 (YouTube) |

### Rendering

```bash
# Render specific composition
npx remotion render src/index.ts ShareExperienceAd out/share-experience.mp4

# Render with custom props
npx remotion render src/index.ts VideoAd out/video.mp4 --props='{"inputVideoPath":"video.mp4"}'
```

### Adding New Compositions

1. Create component in `remotion/src/` (e.g., `NewAd.tsx`)
2. Register in `Root.tsx` with `<Composition>`
3. Add assets to `remotion/public/`

---

## Brand Guidelines

| Element | Value |
|---------|-------|
| Primary Color | `#3357FF` |
| Accent Color | `#51B37F` |
| Website | `theesim.io` |
| Font | Poppins |

## Text Animation Options

| Animation | Effect |
|-----------|--------|
| `fade` | Smooth fade in/out |
| `pop` | Scale bounce effect |
