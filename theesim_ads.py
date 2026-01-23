#!/usr/bin/env python3
"""
TheeSIM Video Ad Cloner
=======================
Clone competitor video ads for TheeSIM using Veo 3.1 + Remotion post-production.

Usage:
    # Step 1: Process competitor video → creates clone prompt
    python theesim_ads.py process input_video.mp4

    # Step 2: Edit the prompt in sessions/[session_id]/prompts/clone_ad.txt

    # Step 3: Generate video
    python theesim_ads.py generate sessions/[session_id]/prompts/clone_ad.txt
"""

import os
import sys
import json
import time
import shutil
import subprocess
import argparse
from pathlib import Path
from datetime import datetime
from dataclasses import dataclass, asdict
from typing import Optional, List
from dotenv import load_dotenv

load_dotenv()

# ============================================================
# CONFIGURATION
# ============================================================

PROJECT_ID = os.getenv("GOOGLE_PROJECT_ID", "veo2-484906")
LOCATION = os.getenv("GOOGLE_LOCATION", "us-central1")

BRAND_DIR = Path("brand_guidelines")
SESSIONS_DIR = Path("sessions")
REMOTION_DIR = Path(__file__).parent / "remotion"

BRAND = {
    "name": "TheeSIM",
    "primary": "#3357FF",
    "accent": "#51B37F",
    "website": "theesim.io",
}

# Competitor brands to replace in transcript
COMPETITORS = ["Airalo", "AeroLo", "Aerolo", "airalo", "aerolo", "Holafly", "Nomad", "holafly"]

# Default video settings
DEFAULT_FPS = 30
DEFAULT_WIDTH = 720
DEFAULT_HEIGHT = 1280


# ============================================================
# DATA CLASSES
# ============================================================

@dataclass
class TextOverlay:
    """Text overlay for FFmpeg"""
    text: str
    start: float
    end: float
    x: str = "(w-text_w)/2"
    y: str = "h-120"
    size: int = 48
    color: str = "white"
    box: bool = True
    box_color: str = "black@0.6"
    box_padding: int = 12
    animation: str = "fade"
    animation_duration: float = 0.3


@dataclass
class PromptConfig:
    """Video generation prompt configuration"""
    name: str
    title: str
    description: str
    veo_prompt: str
    text_overlays: List[dict]
    duration: int = 8
    aspect_ratio: str = "9:16"

    def to_dict(self):
        return asdict(self)

    @classmethod
    def from_dict(cls, data):
        return cls(**data)


# ============================================================
# HELPERS
# ============================================================

def check_dependencies():
    """Check required tools"""
    # FFprobe still needed for metadata extraction
    result = subprocess.run(["which", "ffprobe"], capture_output=True)
    if result.returncode != 0:
        print("Error: ffprobe not found. Install with: brew install ffmpeg")
        sys.exit(1)

    # Node.js needed for Remotion
    for tool in ["node", "npm"]:
        result = subprocess.run(["which", tool], capture_output=True)
        if result.returncode != 0:
            print(f"Error: {tool} not found. Install Node.js from https://nodejs.org/")
            sys.exit(1)


def extract_metadata(video_path: Path) -> dict:
    """Extract video metadata"""
    cmd = ["ffprobe", "-v", "quiet", "-print_format", "json",
           "-show_format", "-show_streams", str(video_path)]
    result = subprocess.run(cmd, capture_output=True, text=True)
    data = json.loads(result.stdout)
    video_stream = next((s for s in data["streams"] if s["codec_type"] == "video"), None)
    return {
        "duration": float(data["format"]["duration"]),
        "width": video_stream["width"] if video_stream else 0,
        "height": video_stream["height"] if video_stream else 0,
        "is_vertical": video_stream["height"] > video_stream["width"] if video_stream else True,
    }


def extract_audio(video_path: Path, output_path: Path) -> Path:
    """Extract audio for transcription"""
    cmd = ["ffmpeg", "-y", "-i", str(video_path), "-vn", "-acodec", "pcm_s16le",
           "-ar", "44100", "-ac", "2", str(output_path)]
    subprocess.run(cmd, capture_output=True, check=True)
    return output_path


def transcribe_audio(audio_path: Path) -> str:
    """Transcribe audio using Whisper"""
    try:
        import whisper
        model = whisper.load_model("base")
        result = model.transcribe(str(audio_path))
        return result["text"].strip()
    except ImportError:
        print("  Warning: Whisper not installed, skipping transcription")
        return ""


def replace_competitor_brands(text: str) -> str:
    """Replace competitor brand names"""
    result = text
    for comp in COMPETITORS:
        result = result.replace(comp, "the eSIM")
        result = result.replace(comp.lower(), "the eSIM")
        result = result.replace(comp.upper(), "THE ESIM")
    return result


# ============================================================
# PROMPT GENERATION
# ============================================================

def generate_clone_prompt(transcript: str, metadata: dict) -> PromptConfig:
    """
    Generate a single clone prompt based on the competitor's transcript.
    """
    clean_transcript = replace_competitor_brands(transcript)
    duration = min(8, int(metadata.get("duration", 8)))  # Veo 3.1 max is 8s

    # Create a UGC-style clone prompt
    veo_prompt = f"""A young white American woman content creator films herself in selfie-mode while traveling through Europe. She speaks directly to camera with enthusiasm, saying: "{clean_transcript[:200]}"

She walks through beautiful European streets with cafes and landmarks. Holds up phone briefly to show the app. Bright natural lighting, casual outfit, authentic UGC TikTok style. Handheld selfie camera, vertical 9:16.

No text overlays. No subtitles. No captions. Clean video only."""

    # Default text overlays - user should customize these
    text_overlays = [
        {"text": "Don't travel without this!", "start": 0, "end": 2.5, "y": "100", "size": 52, "color": "white", "animation": "pop"},
        {"text": "200+ countries | No roaming bills", "start": 2.5, "end": 5.5, "y": "h-140", "size": 44, "color": "#3357FF", "animation": "fade"},
        {"text": "Visit theesim.io now!", "start": 5.5, "end": 8, "y": "h-140", "size": 48, "color": "#51B37F", "animation": "pop"},
    ]

    return PromptConfig(
        name="clone_ad",
        title="TheeSIM Clone Ad",
        description="Clone of competitor ad for TheeSIM",
        veo_prompt=veo_prompt,
        text_overlays=text_overlays,
        duration=duration,
        aspect_ratio="9:16" if metadata.get("is_vertical", True) else "16:9"
    )


def save_prompt(prompt: PromptConfig, output_path: Path, transcript: str = ""):
    """Save prompt configuration to file"""
    output_path.parent.mkdir(parents=True, exist_ok=True)

    content = f"""# {prompt.title}
# {prompt.description}
# Generated: {datetime.now().isoformat()}
# ============================================================

## VEO 3.1 PROMPT (clean video, no text)

{prompt.veo_prompt}

## POST-PRODUCTION TEXT OVERLAYS

"""
    for i, overlay in enumerate(prompt.text_overlays, 1):
        content += f"{i}. [{overlay['start']:.1f}s - {overlay['end']:.1f}s] \"{overlay['text']}\"\n"
        if 'color' in overlay and overlay['color'] != 'white':
            content += f"   Color: {overlay['color']}\n"
        if 'animation' in overlay:
            content += f"   Animation: {overlay['animation']}\n"

    content += f"""
## SETTINGS

- Duration: {prompt.duration} seconds
- Aspect Ratio: {prompt.aspect_ratio}
- End Card: 2.5 seconds

## ORIGINAL TRANSCRIPT (for reference)

{transcript}

## JSON CONFIG (for script)

```json
{json.dumps(prompt.to_dict(), indent=2)}
```
"""

    with open(output_path, "w") as f:
        f.write(content)


# ============================================================
# PROCESS COMMAND
# ============================================================

def process_video(video_path: str) -> dict:
    """
    Process competitor video and generate clone prompt.
    """
    video_path = Path(video_path)
    if not video_path.exists():
        print(f"Error: Video not found: {video_path}")
        sys.exit(1)

    # Create session
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    session_id = f"{timestamp}_{video_path.stem}"
    session_dir = SESSIONS_DIR / session_id

    print("=" * 60)
    print(f"PROCESSING: {video_path.name}")
    print(f"Session: {session_id}")
    print("=" * 60)

    check_dependencies()

    # Create directories
    (session_dir / "extracted").mkdir(parents=True, exist_ok=True)
    (session_dir / "prompts").mkdir(parents=True, exist_ok=True)
    (session_dir / "output").mkdir(parents=True, exist_ok=True)

    # Step 1: Extract metadata
    print("\n[1/4] Extracting metadata...")
    metadata = extract_metadata(video_path)
    print(f"  Duration: {metadata['duration']:.1f}s, Resolution: {metadata['width']}x{metadata['height']}")

    # Step 2: Extract audio
    print("\n[2/4] Extracting audio...")
    audio_path = session_dir / "extracted" / "audio.wav"
    extract_audio(video_path, audio_path)

    # Step 3: Transcribe
    print("\n[3/4] Transcribing audio...")
    transcript = transcribe_audio(audio_path)
    if transcript:
        print(f"  Transcript: {transcript[:100]}...")

    # Step 4: Generate clone prompt
    print("\n[4/4] Generating clone prompt...")
    prompt = generate_clone_prompt(transcript, metadata)
    prompt_path = session_dir / "prompts" / "clone_ad.txt"
    save_prompt(prompt, prompt_path, transcript)
    print(f"  Created: {prompt_path.name}")

    # Save session info
    session_info = {
        "session_id": session_id,
        "created_at": datetime.now().isoformat(),
        "input_video": str(video_path),
        "metadata": metadata,
        "transcript": transcript,
    }
    with open(session_dir / "session_info.json", "w") as f:
        json.dump(session_info, f, indent=2)

    print("\n" + "=" * 60)
    print("PROCESSING COMPLETE")
    print("=" * 60)
    print(f"\nEdit your prompt: {prompt_path}")
    print(f"\nThen generate: python theesim_ads.py generate {prompt_path}")

    return session_info


# ============================================================
# VIDEO GENERATION
# ============================================================

def load_prompt_config(prompt_path: Path) -> PromptConfig:
    """Load prompt configuration from file"""
    content = prompt_path.read_text()
    if "```json" in content:
        json_start = content.index("```json") + 7
        json_end = content.index("```", json_start)
        json_str = content[json_start:json_end].strip()
        data = json.loads(json_str)
        return PromptConfig.from_dict(data)
    else:
        raise ValueError(f"No JSON config found in {prompt_path}")


def load_brand_config() -> dict:
    """Load brand configuration from JSON file"""
    config_path = BRAND_DIR / "brand_config.json"
    if config_path.exists():
        with open(config_path) as f:
            return json.load(f)
    return {}


def generate_clean_video(prompt: str, output_path: Path, duration: int = 8, aspect_ratio: str = "9:16") -> Optional[Path]:
    """Generate clean video with Veo 3.1"""
    from google import genai
    from google.genai import types

    client = genai.Client(vertexai=True, project=PROJECT_ID, location=LOCATION)

    full_prompt = f"""{prompt}

CRITICAL: No text, no subtitles, no captions, no watermarks. Clean video only."""

    config = types.GenerateVideosConfig(
        aspect_ratio=aspect_ratio,
        number_of_videos=1,
        duration_seconds=duration,
        person_generation="allow_all",
        generate_audio=True,
        resolution="720p",
        negative_prompt="text, subtitles, captions, watermarks, logos, UI elements",
    )

    print(f"  Submitting to Veo 3.1...")
    operation = client.models.generate_videos(
        model="veo-3.1-generate-001",
        source=types.GenerateVideosSource(prompt=full_prompt),
        config=config
    )

    print(f"  Operation: {operation.name}")
    print("  Generating", end="", flush=True)

    while not operation.done:
        print(".", end="", flush=True)
        time.sleep(10)
        operation = client.operations.get(operation)

    print(" Done!")

    response = operation.result
    if response and response.generated_videos:
        video = response.generated_videos[0]
        if video.video and video.video.video_bytes:
            output_path.parent.mkdir(parents=True, exist_ok=True)
            with open(output_path, "wb") as f:
                f.write(video.video.video_bytes)
            return output_path

    return None


# ============================================================
# REMOTION POST-PRODUCTION
# ============================================================

def setup_remotion() -> bool:
    """One-time setup: install npm dependencies and copy brand assets"""
    public_dir = REMOTION_DIR / "public"
    public_dir.mkdir(parents=True, exist_ok=True)

    # Check if node_modules exists
    node_modules = REMOTION_DIR / "node_modules"
    if not node_modules.exists():
        print("  Installing Remotion dependencies...")
        result = subprocess.run(
            ["npm", "install"],
            cwd=str(REMOTION_DIR),
            capture_output=True,
            text=True
        )
        if result.returncode != 0:
            print(f"  Error installing dependencies: {result.stderr}")
            return False
        print("  Dependencies installed.")

    # Copy brand assets to public directory
    assets_to_copy = [
        (BRAND_DIR / "logos" / "theesim_logo.png", "theesim_logo.png"),
        (BRAND_DIR / "photos" / "Video_End_Image.png", "Video_End_Image.png"),
        (BRAND_DIR / "screenshots" / "app_home.png", "app_home.png"),
    ]

    for src, dest_name in assets_to_copy:
        dest = public_dir / dest_name
        if src.exists() and not dest.exists():
            shutil.copy(src, dest)

    return True


def convert_overlays_to_frames(overlays: List[dict], fps: int = DEFAULT_FPS) -> List[dict]:
    """Convert time-based overlays to frame-based for Remotion"""
    frame_overlays = []
    for overlay in overlays:
        frame_overlay = {
            "text": overlay.get("text", ""),
            "startFrame": int(overlay.get("start", 0) * fps),
            "endFrame": int(overlay.get("end", 3) * fps),
            "y": str(overlay.get("y", "h-120")),
            "size": overlay.get("size", 48),
            "color": overlay.get("color", "white"),
            "animation": overlay.get("animation", "fade"),
        }
        if "box_color" in overlay:
            frame_overlay["boxColor"] = overlay["box_color"]
        if "box_padding" in overlay:
            frame_overlay["boxPadding"] = overlay["box_padding"]
        frame_overlays.append(frame_overlay)
    return frame_overlays


def render_with_remotion(
    input_video: Path,
    output_path: Path,
    config: PromptConfig,
    metadata: dict
) -> bool:
    """
    Render video with Remotion post-production.
    All overlays (text, phone mockup, logo, end card) are composited in a single render.
    """
    # Setup Remotion if needed
    if not setup_remotion():
        return False

    public_dir = REMOTION_DIR / "public"

    # Copy input video to Remotion public directory
    video_filename = "input_video.mp4"
    video_dest = public_dir / video_filename
    shutil.copy(input_video, video_dest)

    # Get video properties
    fps = DEFAULT_FPS
    width = metadata.get("width", DEFAULT_WIDTH)
    height = metadata.get("height", DEFAULT_HEIGHT)
    duration = min(metadata.get("duration", 8), config.duration)

    # Build render config
    render_config = {
        "inputVideoPath": video_filename,
        "videoDuration": duration,
        "fps": fps,
        "width": width,
        "height": height,
        "textOverlays": convert_overlays_to_frames(config.text_overlays, fps),
        "phoneMockup": {
            "enabled": True,
            "startFrame": int(2 * fps),  # Show from 2s
            "endFrame": int(6 * fps),    # Hide at 6s
            "screenshotPath": "app_home.png",
            "widthPercent": 25,
            "paddingXPercent": 5,
            "paddingYPercent": 15,
        },
        "logoWatermark": {
            "enabled": True,
            "logoPath": "theesim_logo.png",
            "height": 60,
            "paddingX": 20,
            "paddingY": 20,
        },
        "endCard": {
            "enabled": True,
            "imagePath": "Video_End_Image.png",
            "durationSeconds": 2.5,
        },
    }

    # Write config file
    config_path = REMOTION_DIR / "render_config.json"
    with open(config_path, "w") as f:
        json.dump(render_config, f, indent=2)

    # Run Remotion render
    print("  Running Remotion render...")
    cmd = [
        "npx", "remotion", "render",
        "VideoAd",
        str(output_path.absolute()),
        f"--props={config_path.absolute()}",
    ]

    result = subprocess.run(
        cmd,
        cwd=str(REMOTION_DIR),
        capture_output=True,
        text=True
    )

    # Cleanup temp files
    video_dest.unlink(missing_ok=True)
    config_path.unlink(missing_ok=True)

    if result.returncode != 0:
        print(f"  Remotion error: {result.stderr}")
        return False

    return True


def generate_video(prompt_path: str, output_dir: str = None) -> Optional[Path]:
    """Generate video from prompt with Remotion post-production pipeline"""
    prompt_path = Path(prompt_path)
    if not prompt_path.exists():
        print(f"Error: Prompt file not found: {prompt_path}")
        sys.exit(1)

    config = load_prompt_config(prompt_path)

    if output_dir:
        out_dir = Path(output_dir)
    else:
        session_dir = prompt_path.parent.parent
        out_dir = session_dir / "output"

    out_dir.mkdir(parents=True, exist_ok=True)

    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    base_name = f"{config.name}_{timestamp}"

    print("=" * 60)
    print(f"GENERATING: {config.title}")
    print("=" * 60)

    check_dependencies()

    # Step 1: Generate clean video with Veo 3.1
    print(f"\n[1/2] Generating clean video with Veo 3.1 ({config.aspect_ratio})...")
    clean_video = out_dir / f"{base_name}_clean.mp4"
    result = generate_clean_video(config.veo_prompt, clean_video, config.duration, config.aspect_ratio)
    if not result:
        print("  Error: Video generation failed")
        return None
    print(f"  Saved: {clean_video.name}")

    # Get video metadata
    metadata = extract_metadata(clean_video)

    # Step 2: Post-production with Remotion (all overlays in one render)
    print("\n[2/2] Post-production with Remotion...")
    print("  Adding: text overlays, phone mockup, logo, end card")
    final_video = out_dir / f"{base_name}_final.mp4"

    if render_with_remotion(clean_video, final_video, config, metadata):
        print("  Render complete!")
        # Cleanup clean video
        clean_video.unlink(missing_ok=True)
    else:
        print("  Warning: Remotion render failed, using clean video")
        final_video = clean_video

    # Final info
    duration_cmd = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(final_video)],
        capture_output=True, text=True
    )
    final_duration = float(duration_cmd.stdout.strip()) if duration_cmd.stdout.strip() else 0
    file_size = final_video.stat().st_size / (1024 * 1024)

    print("\n" + "=" * 60)
    print("COMPLETE")
    print("=" * 60)
    print(f"\nFinal: {final_video}")
    print(f"Duration: {final_duration:.1f}s | Size: {file_size:.1f} MB")

    return final_video


# ============================================================
# CLI
# ============================================================

def main():
    parser = argparse.ArgumentParser(
        description="TheeSIM Video Ad Cloner",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  # Process competitor video
  python theesim_ads.py process competitor_video.mp4

  # Edit the prompt, then generate
  python theesim_ads.py generate sessions/[id]/prompts/clone_ad.txt

  # List sessions
  python theesim_ads.py list
        """
    )

    subparsers = parser.add_subparsers(dest="command", help="Commands")

    # Process command
    proc = subparsers.add_parser("process", help="Process competitor video")
    proc.add_argument("video", help="Input video file")

    # Generate command
    gen = subparsers.add_parser("generate", help="Generate video from prompt")
    gen.add_argument("prompt", help="Prompt file path")
    gen.add_argument("--output", "-o", help="Output directory")

    # List sessions
    subparsers.add_parser("list", help="List sessions")

    args = parser.parse_args()

    if args.command == "process":
        process_video(args.video)

    elif args.command == "generate":
        generate_video(args.prompt, args.output)

    elif args.command == "list":
        if not SESSIONS_DIR.exists():
            print("No sessions found.")
            return
        sessions = sorted(SESSIONS_DIR.iterdir(), reverse=True)
        print("\nSessions:")
        for s in sessions[:10]:
            info_file = s / "session_info.json"
            if info_file.exists():
                with open(info_file) as f:
                    info = json.load(f)
                print(f"  {s.name}")
                print(f"    Created: {info.get('created_at', 'N/A')[:19]}")

    else:
        parser.print_help()


if __name__ == "__main__":
    main()
