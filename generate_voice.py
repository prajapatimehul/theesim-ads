#!/usr/bin/env python3
"""Generate female voiceover using Google Cloud TTS"""

from google.cloud import texttospeech
from google.api_core.client_options import ClientOptions
import os

# Project configuration
PROJECT_ID = os.getenv("GOOGLE_PROJECT_ID", "veo2-484906")

# TheeSIM = "the eSIM" - pronounced as "thee e-sim"
SCRIPT = """Traveling abroad? Get unlimited data instantly with thee e-sim.
Unlimited data in over 200 countries. Instant activation, no SIM card needed. Save up to 90 percent on roaming.
Your e-sim. Seamlessly connected.
5G and LTE speeds worldwide. One plan covers multiple countries. Zero queues. Zero stress.
Why do smart travelers choose thee e-sim? Premium coverage at half the price. Set up in under 60 seconds. Trusted by over 500,000 travelers worldwide.
thee e-sim dot I O. The world is waiting."""

def generate_voiceover():
    # Set quota project
    client = texttospeech.TextToSpeechClient(
        client_options=ClientOptions(quota_project_id=PROJECT_ID)
    )

    # Set the text input
    synthesis_input = texttospeech.SynthesisInput(text=SCRIPT)

    # Select a female voice - en-US-Journey-F is natural and expressive
    voice = texttospeech.VoiceSelectionParams(
        language_code="en-US",
        name="en-US-Journey-F",  # Female Journey voice - very natural
        ssml_gender=texttospeech.SsmlVoiceGender.FEMALE
    )

    # Audio config - high quality
    audio_config = texttospeech.AudioConfig(
        audio_encoding=texttospeech.AudioEncoding.MP3,
        speaking_rate=1.0,  # Normal speed
        pitch=0.0,  # Normal pitch
        effects_profile_id=["headphone-class-device"]  # Optimize for headphones
    )

    print("Generating voiceover with Google Cloud TTS...")
    print(f"Voice: en-US-Journey-F (Female)")
    print(f"Script: {SCRIPT[:50]}...")

    # Generate speech
    response = client.synthesize_speech(
        input=synthesis_input,
        voice=voice,
        audio_config=audio_config
    )

    # Save to file - both output and remotion public folder
    output_path = "remotion/public/theesim_voiceover_v2.mp3"
    os.makedirs("remotion/public", exist_ok=True)

    with open(output_path, "wb") as out:
        out.write(response.audio_content)

    print(f"Voiceover saved to: {output_path}")
    return output_path

if __name__ == "__main__":
    generate_voiceover()
