# TheeSIM Video Ad Cloner

Clone competitor video ads for TheeSIM using Veo 3.1 + FFmpeg post-production.

## Quick Start

```bash
source .venv/bin/activate

# Step 1: Process competitor video → creates clone prompt
python theesim_ads.py process Input/input-ad.mp4

# Step 2: Edit the prompt
# Edit: sessions/[session_id]/prompts/clone_ad.txt

# Step 3: Generate video
python theesim_ads.py generate sessions/[session_id]/prompts/clone_ad.txt
```

## Workflow

```
Input Video → Transcribe → Create Clone Prompt → Edit Prompt → Generate Video
```

1. **Process**: Extracts audio, transcribes with Whisper, creates editable prompt
2. **Edit**: Customize the Veo prompt and text overlays
3. **Generate**: Veo 3.1 creates video → FFmpeg adds text, phone mockup, logo, end card

## Project Structure

```
theesim-ads/
├── theesim_ads.py              # Main script
├── brand_guidelines/
│   ├── brand_config.json       # Brand colors, fonts
│   ├── logos/theesim_logo.png  # Logo watermark
│   ├── photos/Video_End_Image.png  # End card
│   └── screenshots/app_home.png    # Phone mockup content
├── sessions/
│   └── [timestamp]_[video]/
│       ├── prompts/clone_ad.txt    # Edit this!
│       └── output/                 # Final videos
└── Input/                      # Input videos
```

## Commands

```bash
# Process competitor video
python theesim_ads.py process <video>

# Generate from prompt
python theesim_ads.py generate <prompt_file>

# List sessions
python theesim_ads.py list
```

## Prompt File Format

The prompt file contains:
- **VEO 3.1 PROMPT**: What Veo generates (no text - added in post)
- **TEXT OVERLAYS**: Text added via FFmpeg with timing and animations
- **JSON CONFIG**: Machine-readable config for the script

## Text Animation Options

| Animation | Effect |
|-----------|--------|
| `fade` | Smooth fade in/out |
| `pop` | Scale bounce effect |

## Brand Colors

- Primary: `#3357FF`
- Accent: `#51B37F`
- Website: `theesim.io`

## Notes

- Veo 3.1 max duration: 8 seconds
- Competitor brands auto-replaced with "the eSIM"
- End card adds 2.5 seconds to final video
