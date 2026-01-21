# Generate Video Prompt

Create an AI video prompt from a competitor ad video, using brand guidelines for customization.

## When to Use

- User provides a video ad to analyze
- User wants to create a branded version of a competitor ad
- User asks to "copy this ad" or "make a video like this"

## Inputs

- `video_path`: Path to input video file (required)
- `brand_name`: Brand name (default: "TheeSIM")

## Workflow Steps

### 1. Create Session
Generate timestamped session ID: `YYYYMMDD_HHMMSS_Brand_VideoName`

### 2. Extract Audio
```bash
ffmpeg -i video.mp4 -vn -acodec pcm_s16le -ar 44100 audio.wav
```

### 3. Extract Keyframes
```bash
ffmpeg -i video.mp4 -vf "fps=1" keyframe_%04d.png
```

### 4. Transcribe Audio
```python
import whisper
model = whisper.load_model("base")
result = model.transcribe("audio.wav")
```

### 5. Load Brand Guidelines
Read `brand_guidelines/brand_config.json`:
- Colors (primary, secondary, accent, gradient)
- Typography (fonts)
- Voice & tone
- Key messages

### 6. Find Reference Images
Scan `brand_guidelines/` for:
- `logos/*.png` - Up to 3 for Veo 3.1 reference
- `screenshots/*.png`
- `photos/*.png`

### 7. Generate Prompt
Combine:
- Transcribed voiceover (with brand name replaced)
- Brand colors in hex format
- Visual style from keyframe analysis
- Scene breakdown with timing
- Production notes

### 8. Save & Present
- Save to `sessions/{session_id}/generated/prompt_*.txt`
- Show prompt to user for approval
- Wait for user to approve or request edits

## Output

```
sessions/{session_id}/
├── session_info.json
├── extracted/
│   ├── audio/audio.wav
│   └── analysis/
│       ├── keyframe_*.png
│       └── style_analysis.json
└── generated/
    └── prompt_{session_id}.txt
```

## Prompt Format

```
A vertical social media advertisement for {brand_name}.
Tagline: "{tagline}"

VOICEOVER SCRIPT:
"{transcript}"

BRAND COLORS:
- Primary: {primary_color} ({hex})
- Secondary: {secondary_color} ({hex})
- Background gradient: {gradient_start} to {gradient_end}
- Accent: {accent_color} ({hex})

VISUAL STYLE:
- Format: {aspect_ratio}
- Mood: {mood_list}
- Text overlays: {font}, {color}

SCENES:
1. HOOK (0-3s): ...
2. INTRO (3-8s): ...
3. DEMO (8-15s): ...
4. CTA (15-end): ...
```

## Command

```bash
python video_workflow.py video.mp4 --brand "TheeSIM"
```
