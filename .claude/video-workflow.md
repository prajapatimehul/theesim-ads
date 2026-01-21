# Video Generation Workflow

## Overview
This project extracts content from existing video ads and generates AI video prompts for Veo 3 to create new branded videos.

## Workflow Steps

### 1. Input Video Analysis
- Extract audio (WAV format)
- Extract keyframes (1 per second)
- Get video metadata (resolution, fps, duration, aspect ratio)

### 2. Audio Transcription
- Uses OpenAI Whisper (base model)
- Extracts voiceover script from the video

### 3. Style Analysis
- Analyzes visual style from keyframes
- Determines aspect ratio type (vertical/horizontal)
- Identifies format (social media ad, standard, etc.)

### 4. Prompt Generation
- Combines transcript + style analysis
- Replaces original brand with target brand (e.g., "TheeSIM")
- Generates structured prompt with:
  - Voiceover script
  - Visual style specifications
  - Scene breakdown
  - Production notes

### 5. User Approval
- Prompt saved to `generated/prompt.txt`
- User reviews and edits if needed
- User approves before video generation

### 6. Video Generation (on approval)
- Uses Google Veo 3.1 via Vertex AI
- Generates video based on approved prompt
- Saves to `generated/output_*.mp4`

## Directory Structure
```
theesim-ads/
├── .claude/
│   ├── video-workflow.md          # This file
│   └── skills/
│       └── generate-video-prompt.md
├── .env                           # API credentials
├── video_workflow.py              # Main workflow script
├── generate_theesim_video.py      # Standalone video generator
├── extracted/
│   ├── audio/
│   │   └── audio.wav
│   ├── frames/
│   │   └── frame_*.png
│   └── analysis/
│       ├── keyframe_*.png
│       └── style_analysis.json
└── generated/
    ├── prompt.txt
    └── output_*.mp4
```

## Commands

### Generate Prompt from Video
```bash
source .venv/bin/activate
python video_workflow.py <input_video.mp4> --brand "YourBrand"
```

### Generate Video (after approval)
```bash
python video_workflow.py <input_video.mp4> --brand "YourBrand" --generate
```

## Environment Variables
```
GOOGLE_PROJECT_ID=veo2-484906
GOOGLE_LOCATION=us-central1
```

## Authentication
Requires Google Cloud authentication:
```bash
gcloud auth application-default login
```

## Dependencies
- ffmpeg (video/audio extraction)
- openai-whisper (transcription)
- google-genai (Veo 3 API)
- python-dotenv (environment management)

Install:
```bash
uv venv .venv
source .venv/bin/activate
uv pip install google-genai openai-whisper python-dotenv
```
