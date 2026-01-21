# AdClone AI

> **Create world-class video ads by learning from the best.**

Turn any high-performing video ad into a custom branded version using AI-powered analysis and Google Veo 3.1 video generation.

---

## How It Works

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  1. INPUT       │     │  2. EXTRACT     │     │  3. GENERATE    │     │  4. CREATE      │
│                 │     │                 │     │                 │     │                 │
│  Competitor ad  │ ──▶ │  Audio + Style  │ ──▶ │  AI Prompt      │ ──▶ │  Your Video     │
│  + Brand assets │     │  + Transcript   │     │  + Brand colors │     │  with Veo 3.1   │
└─────────────────┘     └─────────────────┘     └─────────────────┘     └─────────────────┘
```

---

## Quick Start

### 1. Setup Brand Guidelines (One Time)

```bash
# Create brand_guidelines folder structure
brand_guidelines/
├── brand_config.json      # Brand colors, fonts, voice
├── logos/                 # Your logo files (PNG/JPG)
├── screenshots/           # App screenshots
└── photos/                # Product photos
```

Edit `brand_config.json` with your brand:
```json
{
  "brand_name": "YourBrand",
  "tagline": "Your tagline here",
  "colors": {
    "primary": { "hex": "#3357FF" },
    "secondary": { "hex": "#002DFF" },
    "accent": { "hex": "#51B37F" }
  }
}
```

### 2. Run the Workflow

```bash
# Activate environment
source .venv/bin/activate

# Generate prompt from any video ad
python video_workflow.py competitor_ad.mp4 --brand "YourBrand"
```

### 3. Review & Approve Prompt

The workflow will:
1. Extract audio and transcribe it
2. Analyze visual style from keyframes
3. Load your brand colors, logos, fonts
4. Generate a detailed AI prompt
5. Save everything to a timestamped session folder

### 4. Generate Video (After Approval)

Once you approve the prompt, generate the video with Veo 3.1.

---

## Complete Workflow

```
You: "Here's a competitor ad: viral_ad.mp4"
                    │
                    ▼
    ┌───────────────────────────────────┐
    │  STEP 1: EXTRACTION               │
    │  • Extract audio → audio.wav      │
    │  • Extract keyframes (1/sec)      │
    │  • Get video metadata             │
    └───────────────────────────────────┘
                    │
                    ▼
    ┌───────────────────────────────────┐
    │  STEP 2: ANALYSIS                 │
    │  • Transcribe audio (Whisper)     │
    │  • Analyze visual style           │
    │  • Detect colors, mood, pacing    │
    └───────────────────────────────────┘
                    │
                    ▼
    ┌───────────────────────────────────┐
    │  STEP 3: BRAND INTEGRATION        │
    │  • Load brand_config.json         │
    │  • Apply brand colors to prompt   │
    │  • Find reference images (logos)  │
    │  • Replace competitor brand name  │
    └───────────────────────────────────┘
                    │
                    ▼
    ┌───────────────────────────────────┐
    │  STEP 4: PROMPT GENERATION        │
    │  • Create detailed video prompt   │
    │  • Include brand colors & style   │
    │  • Save to session folder         │
    │  • Present for your approval      │
    └───────────────────────────────────┘
                    │
                    ▼
    ┌───────────────────────────────────┐
    │  STEP 5: USER APPROVAL            │
    │  • Review generated prompt        │
    │  • Edit if needed                 │
    │  • Approve for video generation   │
    └───────────────────────────────────┘
                    │
                    ▼
    ┌───────────────────────────────────┐
    │  STEP 6: VIDEO GENERATION         │
    │  • Send prompt to Veo 3.1         │
    │  • Include reference images       │
    │  • Generate 8-second video        │
    │  • Save to session folder         │
    └───────────────────────────────────┘
```

---

## Project Structure

```
theesim-ads/
├── video_workflow.py          # Main workflow script
├── generate_theesim_video.py  # Standalone video generator
├── .env                       # API credentials
│
├── brand_guidelines/          # YOUR BRAND ASSETS
│   ├── brand_config.json      # Colors, fonts, voice, tagline
│   ├── logos/
│   │   ├── theesim_logo.png   # Primary logo
│   │   └── theesim_icon.png   # App icon
│   ├── screenshots/
│   │   ├── app_home.png       # App screenshots
│   │   └── app_plans.png
│   └── photos/
│       └── sim_cards.png      # Product photos
│
├── sessions/                  # GENERATED SESSIONS (timestamped)
│   └── 20260120_143958_TheeSIM_video_name/
│       ├── session_info.json  # Session metadata
│       ├── extracted/
│       │   ├── audio/audio.wav
│       │   └── analysis/
│       │       ├── keyframe_*.png
│       │       └── style_analysis.json
│       └── generated/
│           ├── prompt_*.txt   # AI prompt (review this!)
│           └── video_*.mp4    # Generated video
│
└── .claude/                   # Claude Code integration
    ├── video-workflow.md
    └── skills/
        └── generate-video-prompt.md
```

---

## Brand Guidelines

### brand_config.json

```json
{
  "brand_name": "TheeSIM",
  "tagline": "Your destination for quick and reliable eSIMs",
  "website": "https://theesim.io",

  "colors": {
    "primary": { "name": "Brand Blue", "hex": "#3357FF" },
    "secondary": { "name": "Deep Blue", "hex": "#002DFF" },
    "accent": { "name": "Success Green", "hex": "#51B37F" },
    "background": {
      "gradient_start": "#3357FF",
      "gradient_end": "#7B2FFF"
    }
  },

  "typography": {
    "primary_font": "Poppins",
    "secondary_font": "Roboto"
  },

  "voice_and_tone": {
    "personality": ["Helpful", "Clear", "Friendly"],
    "key_messages": [
      "Quick and reliable eSIMs",
      "150+ countries covered",
      "No roaming charges"
    ]
  }
}
```

### Reference Images for Veo 3.1

Veo 3.1 supports up to **3 reference images** for brand consistency:

| Type | Purpose | Example |
|------|---------|---------|
| Logo | Brand visibility | `logos/theesim_logo.png` |
| Screenshot | App interface | `screenshots/app_home.png` |
| Photo | Product/presenter | `photos/presenter.png` |

---

## Commands

| Command | Description |
|---------|-------------|
| `python video_workflow.py video.mp4 --brand "Brand"` | Create new session |
| `python video_workflow.py --list` | List all sessions |

---

## Session Output

Each video you process gets a timestamped session folder:

```
Session ID: 20260120_143958_TheeSIM_video_name
```

Contains:
- `session_info.json` - Full metadata
- `extracted/audio/audio.wav` - Original audio
- `extracted/analysis/keyframe_*.png` - Visual analysis frames
- `generated/prompt_*.txt` - AI prompt (edit before generating)
- `generated/video_*.mp4` - Final generated video

---

## Generated Prompt Example

```
A vertical social media advertisement video for TheeSIM.
Tagline: "Your destination for quick and reliable eSIMs"

VOICEOVER SCRIPT:
"Make sure you don't travel without this..."

BRAND COLORS:
- Primary: TheeSIM Blue (#3357FF)
- Secondary: Deep Blue (#002DFF)
- Background gradient: #3357FF to #7B2FFF
- Accent: Success Green (#51B37F)

VISUAL STYLE:
- Format: Vertical 9:16 for TikTok/Instagram
- Mood: Modern, Trustworthy, Travel-friendly
- Text overlays: Poppins Bold, White

SCENES:
1. HOOK (0-3s): Travel destination shot...
2. PRESENTER (3-8s): Speaking to camera with brand gradient...
3. APP DEMO (8-15s): Show app features...
4. CTA (15-end): Download TheeSIM...
```

---

## Requirements

### Dependencies
```bash
brew install ffmpeg
uv venv .venv && source .venv/bin/activate
uv pip install google-genai openai-whisper python-dotenv
```

### Authentication
```bash
gcloud auth application-default login
```

---

## Tips for Best Results

1. **Choose proven ads** - High engagement/views indicate good creative
2. **Match product category** - eSIM ads work best for eSIM products
3. **Review the prompt** - Small edits can make big differences
4. **Add brand assets** - Logos and screenshots improve consistency
5. **Iterate** - Generate multiple versions, pick the best

---

## Tech Stack

- **FFmpeg** - Video/audio extraction
- **OpenAI Whisper** - Speech-to-text transcription
- **Google Veo 3.1** - AI video generation
- **Python** - Workflow orchestration

---

**Copy the best. Create your own.**
