// SPDX-License-Identifier: MIT
export const site = {
  "product": "voice",
  "name": "JustVoice",
  "tagline": "Audiobook and voice production",
  "headline": [
    "Give your story",
    "a voice."
  ],
  "description": "Turn a manuscript into a cast audiobook. Create reusable voices, direct and review individual lines, and export finished audio from one desktop studio.",
  "hero": {
    "image": "studio-cast.webp",
    "label": "JustVoice Studio · Cast",
    "caption": "The Ninth Facet sample audiobook",
    "alt": "The Cast tab for The Ninth Facet, listing the speakers in the sample audiobook.",
    "width": 1400,
    "height": 880
  },
  "workflowTitle": "From manuscript to mastered audio.",
  "workflowIntro": "Start with a JustWrite book, EPUB, DOCX, Markdown, or plain text. Work through Studio by hand or let Make the audiobook take the first pass.",
  "steps": [
    {
      "title": "Prepare the script",
      "body": "Find speakers, check who says each line, and review the dialogue chapter by chapter."
    },
    {
      "title": "Cast and direct",
      "body": "Audition voices, assign personas to speakers, and tune pronunciation, pacing, and delivery."
    },
    {
      "title": "Render and export",
      "body": "Review takes, rerender individual lines, and export an M4B or chapter WAVs with your mastering settings."
    }
  ],
  "featuresTitle": "The tools behind the voice.",
  "featuresIntro": "Produce an audiobook, build a cast for a game, voice a podcast, or turn a recording into text.",
  "features": [
    {
      "slug": "audiobooks",
      "nav": "Audiobooks",
      "title": "Audiobooks in Studio",
      "body": "Keep the manuscript, cast, takes, and export in the same project.",
      "details": [
        "Import prose and review speaker attribution.",
        "Pause the automated run to hear the cast before rendering.",
        "Review individual takes and export M4B or chapter WAVs with mastering and an ACX check."
      ],
      "guide": "studio",
      "link": "Read the Studio guide",
      "image": {
        "file": "studio-overview.webp",
        "alt": "The Studio overview with audiobook production steps and the Make the audiobook panel.",
        "caption": "Studio · Audiobook workflow",
        "width": 1400,
        "height": 880
      }
    },
    {
      "slug": "voices",
      "nav": "Voices",
      "title": "Cast the way you want",
      "body": "Build a reusable voice library for narrators and characters.",
      "details": [
        "Audition built-in voices with the same test line.",
        "Clone a voice from a reference or design one with a supported model.",
        "Save a persona’s voice and settings, and use lexicons for recurring names and pronunciations."
      ],
      "guide": "personas",
      "link": "Read the personas guide",
      "image": {
        "file": "voices.webp",
        "alt": "The voice library with filters, a test line, and built-in voices.",
        "caption": "Voices · Audition and compare",
        "width": 1400,
        "height": 880
      }
    },
    {
      "slug": "dialogue",
      "nav": "Game dialogue",
      "title": "Dialogue for games",
      "body": "Import a dialogue spreadsheet, cast the characters, and work through the Lines view.",
      "details": [
        "Keep your line IDs through import and export.",
        "Review takes and export per-line WAVs with a JSON sidecar."
      ],
      "guide": "lines",
      "link": "Read the game dialogue guide"
    },
    {
      "slug": "podcasts",
      "nav": "Podcasts",
      "title": "Voice a podcast script",
      "body": "Bring in a script with speakers, choose a voice for each host or guest, and render the episode’s segments in Studio.",
      "details": [
        "Import a labelled Markdown or text script.",
        "Add delivery direction where the selected speech model supports it."
      ],
      "guide": "use-cases",
      "link": "Read the podcast workflow"
    },
    {
      "slug": "dictation",
      "nav": "Dictation",
      "title": "Record and transcribe",
      "body": "Record from the microphone in Captures and review the transcript alongside the original audio.",
      "details": [
        "Choose a local recognition model.",
        "Use optional text cleanup and find the result in Captures."
      ],
      "guide": "dictation",
      "link": "Read the dictation guide"
    },
    {
      "slug": "engines",
      "nav": "Speech engines",
      "title": "Choose where speech runs",
      "body": "Run speech and transcription models through the local runtime or connect a supported speech provider.",
      "details": [
        "Install speech models from AI Settings and check each model’s licence there.",
        "Use the desktop app or run the same studio in a browser through the headless server."
      ],
      "guide": "engines",
      "link": "Read the speech engines guide"
    }
  ],
  "downloadNote": "JustVoice is free and open source. Install the app for your computer, then choose your speech runtime and first model in AI Settings.",
  "platforms": [
    [
      "Windows",
      "64-bit installer"
    ],
    [
      "macOS",
      "Intel and Apple silicon"
    ],
    [
      "Linux",
      "AppImage or .deb"
    ]
  ]
};

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const repo = "https://github.com/delebash/JustVoice";
const guide = (slug) => `${base}/docs/${slug}/`;

export const routes = {
  home: `${base}/`,
  features: `${base}/features/`,
  download: `${base}/#download`,
  docs: guide("getting-started"),
  changelog: guide("whats-new"),
  asset: (name) => `${base}/${name}`,
  repo,
  releases: `${repo}/releases/latest`,
  dev: `${repo}/blob/main/docs/dev/README.md`,
  guide,
};
