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
    "alt": "Studio Cast for The Ninth Facet with speakers and assigned personas.",
    "width": 1360,
    "height": 835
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
