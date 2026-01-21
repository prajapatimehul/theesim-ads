# Brand Guidelines Folder

This folder contains all brand assets used for AI video generation.

## Folder Structure

```
brand_guidelines/
├── brand_config.json      # Main brand configuration
├── logos/                 # Logo files (PNG/JPG)
│   ├── logo_primary.png
│   ├── logo_white.png
│   └── logo_icon.png
├── colors/                # Color palette exports
│   └── palette.png
├── photos/                # Brand photography
│   ├── presenter.png      # Brand presenter/spokesperson
│   ├── product_shot.png
│   └── lifestyle.png
├── screenshots/           # App screenshots
│   ├── home_screen.png
│   ├── country_list.png
│   └── checkout.png
└── fonts/                 # Font files (optional)
    └── brand_font.ttf
```

## brand_config.json

Main configuration file with:

### Colors
```json
{
  "colors": {
    "primary": { "name": "Brand Blue", "hex": "#0066FF" },
    "secondary": { "name": "Teal", "hex": "#00D4AA" },
    "accent": { "name": "Orange", "hex": "#FF6B35" },
    "background": {
      "gradient_start": "#667eea",
      "gradient_end": "#764ba2"
    }
  }
}
```

### Visual Style
```json
{
  "visual_style": {
    "mood": ["Modern", "Trustworthy", "Travel-friendly"],
    "photography_style": "Bright, vibrant travel imagery"
  }
}
```

### Voice & Tone
```json
{
  "voice_and_tone": {
    "personality": ["Helpful", "Clear", "Confident"],
    "key_messages": [
      "Stay connected anywhere",
      "No roaming bills"
    ]
  }
}
```

## Reference Images for Veo 3.1

Veo 3.1 supports up to **3 reference images** for consistency:

| Type | Purpose | Best For |
|------|---------|----------|
| **Character** | Keep presenter consistent | `photos/presenter.png` |
| **Product** | Show app/product | `screenshots/app_mockup.png` |
| **Style** | Visual style reference | `photos/style_reference.png` |

### Image Requirements
- Format: PNG or JPEG
- Resolution: 720p (1280x720) or higher
- Aspect ratio: 16:9 or 9:16

## How It's Used

1. **Colors** → Included in AI prompt for backgrounds, text, CTAs
2. **Logos** → Used as reference images for brand visibility
3. **Screenshots** → Reference for app interface shots
4. **Photos** → Character/presenter consistency

## Adding Your Assets

1. Edit `brand_config.json` with your brand colors
2. Add logo files to `logos/`
3. Add app screenshots to `screenshots/`
4. Add presenter/product photos to `photos/`

The workflow will automatically detect and use these assets.
