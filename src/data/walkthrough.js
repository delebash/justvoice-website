// SPDX-License-Identifier: MIT
export const walkthrough = {
  positioning: {
    heading: "Your studio,",
    accent: "under your control.",
    lede: "Take your manuscript from the first audition to the finished audiobook. Keep your voice library, pronunciation, and takes in your own studio.",
    note: "Run JustVoice as a desktop app or use the same studio in a browser from the headless server.",
    pillars: [
      {
        label: "Local production",
        title: "Keep the work close.",
        body: "Run speech and transcription models on your computer. Your projects, reusable voices, and rendered audio stay in the app’s data folder.",
      },
      {
        label: "Model choice",
        title: "Choose what each task uses.",
        body: "Select speech models for the voices you need. Run attribution and direction with local models or connect a supported provider for the AI passes you want to use.",
      },
      {
        label: "Open source",
        title: "Use and inspect the studio.",
        body: "JustVoice is free and open source. Download the desktop app, browse the code, and check the license of each speech model before using it in a production.",
      },
    ],
  },
  intro: "Follow The Ninth Facet from manuscript to audiobook, then explore the voices, pronunciation tools, effects, and project workspaces behind it.",
  width: 1360,
  height: 835,
  groups: [
    {
      id: "projects",
      rows: [
        {
          title: "Home", file: "screenshots/home.webp",
          heading: "A dashboard for your next session.",
          body: "Pick up the last project, start a new book, game, or episode, and see your voice library and recent work from one dashboard.",
          alt: "JustVoice Home with Continue, Start something, and a summary of the voice library.",
        },
        {
          title: "Projects", file: "screenshots/projects.webp",
          heading: "Keep every production in view.",
          body: "Keep audiobooks, game dialogue, and podcast episodes in one project list. Import a JustWrite book, EPUB, DOCX, Markdown, or plain text for an audiobook, or start with a sample project.",
          alt: "Projects lists The Ninth Facet and the sample game dialogue and podcast projects.",
          guide: "projects", link: "Import or start a project",
        },
      ],
    },
    {
      id: "audiobooks",
      rows: [
        {
          title: "Overview", file: "studio-overview.webp",
          heading: "See where the book stands.",
          body: "Studio shows how far the book has come, from finding its speakers through export. Make the audiobook can run the production for you. Pause at Cast to hear the voices before you render.",
          alt: "Studio Overview for The Ninth Facet with its production steps and Make the audiobook setup.",
          guide: "studio#make-the-audiobook", link: "Make an audiobook",
        },
        {
          title: "Discover", file: "screenshots/discover.webp",
          heading: "Find the people who speak.",
          body: "Scan chapters for people who speak in the story. Review the suggested names and evidence, resolve aliases, and add a speaker yourself when you know the book needs one.",
          alt: "Discover in audiobook Studio with available chapters and the project's speaker list.",
          guide: "studio#discover", link: "Find the speakers",
        },
        {
          title: "Script", file: "screenshots/script.webp",
          heading: "Give each line its speaker.",
          body: "Inspect the script chapter by chapter. Analyze suggests who speaks each line, and you can correct attribution, edit the words that are spoken, or split and merge lines before rendering.",
          alt: "Script in Studio showing the manuscript's chapter and lines.",
          guide: "studio#script", link: "Edit and attribute the script",
        },
        {
          title: "Cast", file: "studio-cast.webp",
          heading: "Hear the cast before rendering.",
          body: "Assign a persona to the narrator and to each character. Use the speaker’s notes to guide the choice, listen to the cast, and carry those voices through the whole book.",
          alt: "The Cast tab with The Ninth Facet speakers and reusable personas side by side.",
          guide: "studio#cast", link: "Cast the book",
        },
        {
          title: "Render", file: "screenshots/render.webp",
          heading: "Choose the take you want to keep.",
          body: "Render eligible chapters or work line by line. Compare takes, mark the one you want to keep, and rerender a line after adjusting its delivery or pronunciation.",
          alt: "Studio Render showing chapter readiness and the controls for producing audio.",
          guide: "studio#render", link: "Render and review takes",
        },
        {
          title: "Export", file: "screenshots/export.webp",
          heading: "Make the files you’ll deliver.",
          body: "Package the book as an M4B or export chapter WAVs. Choose a mastering target and read the ACX check before submitting a book.",
          alt: "Studio Export with audiobook formats and the ACX check.",
          guide: "import-and-export", link: "See export formats",
        },
      ],
    },
    {
      id: "voices",
      rows: [
        {
          title: "Voices", file: "voices.webp",
          heading: "Audition voices against the same line.",
          body: "Explore the voice library by model, language, and voice type. Type one audition line and play it against several voices so you can hear the differences.",
          alt: "Voices with search filters, a shared test line, and the built-in voices table.",
          guide: "voices", link: "Explore the voice library",
        },
        {
          title: "Personas", file: "screenshots/personas.webp",
          heading: "Save a character’s voice and delivery.",
          body: "A persona keeps a voice and its delivery together. Make a narrator or character once, give it a recognizable name, then cast it in more than one project.",
          alt: "The Personas library with named narrator and character presets and their assigned voices.",
          guide: "personas#the-list", link: "Organize your personas",
        },
        {
          title: "Persona editor", file: "screenshots/persona-editor.webp",
          heading: "Set the pace, pitch, and pauses.",
          body: "Set the voice, pace, pitch, gain, and pauses, then audition a line with Hear it. Use a built-in voice or make a clone, design, or blend where the selected model supports it.",
          alt: "The narrator persona editor with its chosen voice and How it speaks controls.",
          guide: "personas#the-personas-page", link: "Shape a persona’s delivery",
        },
        {
          title: "Lexicons", file: "screenshots/lexicons.webp",
          heading: "Keep recurring names consistent.",
          body: "Save pronunciations for names, invented places, acronyms, and other recurring words. Use a spoken alias or IPA where the model supports it. Apply the lexicon to an individual project or reuse it across projects.",
          alt: "The example lexicon open with written forms and pronunciation entries.",
          guide: "lexicons", link: "Set up a pronunciation lexicon",
        },
        {
          title: "Effects", file: "screenshots/effect-presets.webp",
          heading: "Save your processing as a preset.",
          body: "Browse built-in processing presets and save chains you want to reuse. Use the Effects library to manage presets and load a copy of a chain into the persona that needs it.",
          alt: "The Effects page lists the built-in sound presets and the effects in each chain.",
          guide: "effects#built-in-presets", link: "Browse effect presets",
        },
        {
          title: "Effect chain editor", file: "screenshots/effects.webp",
          heading: "Build and tune a chain.",
          body: "Reorder effects, adjust their settings, and compare dry and processed playback when auditioning with a voice. Save a custom chain for a recurring sound, such as radio dialogue or a room treatment.",
          alt: "The effect chain editor with its processing stages and parameter controls.",
          guide: "effects#edit-a-chain", link: "Build a chain",
        },
      ],
    },
    {
      id: "dialogue",
      rows: [
        {
          id: "game-lines", title: "Game dialogue", file: "screenshots/games.webp",
          heading: "Keep line IDs through export.",
          body: "Import a dialogue sheet, cast the speakers, and review the lines in a grid. Keep each stable line ID through export, with one WAV per line and a JSON sidecar.",
          alt: "The game Lines workspace for Emberfall, with stable line IDs, speakers, and the dialogue.",
          guide: "lines", link: "Produce game dialogue",
        },
        {
          id: "podcasts", title: "Podcast scripts", file: "screenshots/podcast.webp",
          heading: "Work through an episode by segment.",
          body: "Bring in a labeled script, assign voices to hosts and guests, and work through the episode’s segments in Studio. Review each spoken segment before exporting the audio.",
          alt: "The podcast project in Studio showing the Signal & Noise script and its speakers.",
          guide: "use-cases", link: "See the podcast workflow",
        },
        {
          id: "dictation", title: "Captures and transcription", file: "screenshots/captures.webp",
          heading: "Turn a recording into text.",
          body: "With a transcription model set up, press Record in Captures to transcribe the microphone. Keep the raw transcript, optionally clean it up, and copy the text from the Captures tab.",
          alt: "Captures shows a sample recording, transcript, and the in-app Record control.",
          guide: "dictation", link: "Set up in-app recording",
        },
      ],
    },
    {
      id: "engines",
      rows: [
        {
          title: "AI Settings · Speech", file: "screenshots/speech.webp",
          heading: "Pick your speech models.",
          body: "Install the local speech runtime and choose the synthesis and recognition models you need. Check model requirements and licensing, and choose where a model should run.",
          alt: "The Speech tab in AI Settings with the local runtime and speech model catalog.",
          guide: "engines", link: "Choose speech models",
        },
        {
          title: "AI Settings · Routing by feature", file: "screenshots/routing.webp",
          heading: "Assign a model to each task.",
          body: "Choose which model handles tasks such as speaker attribution, direction, and transcription. Open a feature to inspect its preset and tune how that task runs.",
          alt: "Routing by feature lists individual AI tasks and their model assignments.",
          guide: "ai-features", link: "Configure the AI features",
        },
        {
          title: "AI Tasks", file: "screenshots/tasks.webp",
          heading: "Follow the work while it runs.",
          body: "Open AI Tasks from the sidebar to see work in progress and recent jobs. Follow a render or AI pass while you work on another screen, and use the task’s controls to cancel or retry when available.",
          alt: "The JustVoice AI Tasks drawer open over the Mastering settings.",
        },
        {
          title: "App Settings · Mastering", file: "screenshots/settings.webp",
          heading: "Set a target for the finished audio.",
          body: "Tune loudness, peak, and silence for ACX, iAudio, Podcast, and YouTube targets. App Settings also covers storage, backup, server access, and appearance.",
          alt: "JustVoice Mastering settings with selectable targets and audio measurements.",
          guide: "mastering", link: "Set mastering targets",
        },
      ],
    },
  ],
};
