import hashlib
import json
import os
import re
import wave
from pathlib import Path

from piper import PiperVoice
from piper.config import SynthesisConfig


ROOT = Path(__file__).resolve().parents[1]
MODEL = Path(os.environ.get("PIPER_MODEL", "/private/tmp/lemon-piper-model/en_US-lessac-medium.onnx"))
OUTPUT_DIR = ROOT / "public/assets/lemon/audio"
MANIFEST_PATH = ROOT / "src/generated-audio-manifest.json"

source = (ROOT / "src/App.jsx").read_text(encoding="utf-8")
scene_source = source.split("const scenes = [", 1)[1].split("const sightWordTokens", 1)[0]
dialogue = re.findall(r'\{ speaker: "[^"]+", text: "([^"]+)" \}', scene_source)
prompts = [
    "Tap the word.", "Push the door.", "Raise your hand.",
    "Match each tradition with the country.",
    "What makes communities stronger?",
    "Which picture shows the community now?",
    "Match each person with the plan.",
    "China", "USA", "India", "Chinese New Year", "Thanksgiving", "Diwali",
    "Different cultures", "More buildings", "Fewer people",
    "Picture one", "Picture two", "Picture three",
    "Alex", "Mia", "Western culture", "Family traditions",
    "Yes! Different cultures make communities stronger.",
    "Look at the people again.",
    "Correct! This is the community now.",
    "Listen again. Which picture shows now?",
    "Choose a country first.", "Choose a person first.", "Try again.",
    "Count me in too!", "Great job!",
    "community", "culture", "tradition", "custom", "society",
]

voice = PiperVoice.load(MODEL)
config = SynthesisConfig(length_scale=1.08, noise_scale=0.6, noise_w_scale=0.75, volume=0.92)
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
manifest = {}

for text in dict.fromkeys(dialogue + prompts):
    filename = f"{hashlib.sha1(text.encode('utf-8')).hexdigest()[:12]}.wav"
    output_path = OUTPUT_DIR / filename
    with wave.open(str(output_path), "wb") as wav_file:
        voice.synthesize_wav(text, wav_file, syn_config=config)
    manifest[text] = f"/assets/lemon/audio/{filename}"

MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Generated {len(manifest)} local AI voice clips.")
