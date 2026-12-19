/**
 * Project catalog for Tyler (@appsscriptdev).
 * Note: Core SEO markup is rendered directly inside index.html so search engines
 * index all details without JavaScript. Use this registry when adding new tools
 * or rendering dynamic views.
 *
 * To add a new project in the future:
 * 1. Append an entry below.
 * 2. Add a static project card in index.html under #projects.
 * 3. Create /<slug>/index.html and add its URL to sitemap.xml.
 */
window.TYLER_PROJECTS = [
  {
    name: "PlugitLive",
    slug: "plugitlive",
    version: "0.2.0",
    platform: "macOS (Apple Silicon ARM64)",
    license: "Open Source",
    price: "$0",
    tags: ["C++20", "JUCE", "CoreAudio HAL", "AU / VST3", "CoreMIDI"],
    summary:
      "Ultra-low-latency live AU and VST3 plugin rack for Apple Silicon Macs with scoped parameter snapshots, Cue Set Lists, CoreMIDI recall, and sample-accurate PDC.",
    pageUrl: "/plugitlive/",
    githubUrl: "https://github.com/appsscriptdev/PlugitLive",
    downloadUrl:
      "https://github.com/appsscriptdev/PlugitLive/releases/download/v0.2.0/PlugitLive-0.2.0-arm64.dmg",
    cashtag: "$tylerneedsdollars",
    cashAppUrl: "https://cash.app/$tylerneedsdollars"
  },
  {
    name: "MIDI Auditor",
    slug: "midi-auditor",
    version: "1.0.0",
    platform: "macOS 14+",
    license: "MIT",
    price: "$0",
    tags: ["Swift 6", "CoreMIDI", "IOKit", "SwiftUI", "SysEx"],
    summary:
      "Native macOS hardware MIDI reverse-engineering, 128-cell LED feedback lab, auto-mapper, and < 0.1 ms virtual MIDI translator.",
    pageUrl: "/midi-auditor/",
    githubUrl: "https://github.com/appsscriptdev/midi-auditor",
    downloadUrl:
      "https://github.com/appsscriptdev/midi-auditor/releases/download/v1.0.0/Midi-Auditor-macOS-v1.0.0.zip",
    homebrewCommand: "brew install --cask appsscriptdev/tap/midi-auditor",
    cashtag: "$tylerneedsdollars",
    cashAppUrl: "https://cash.app/$tylerneedsdollars"
  },
  {
    name: "Frequency Trainer",
    slug: "frequency-trainer",
    version: "1.0.0",
    platform: "macOS 14+ (Apple Silicon & Intel Universal)",
    license: "Open Source",
    price: "$0",
    tags: ["SwiftUI", "AVAudioEngine", "CoreAudio", "RBJ EQ", "Ear Training"],
    summary:
      "macOS ear-training app for audio engineers: identify sine waves and pink-noise EQ boosts across a 25-pitch graded challenge. Free universal .dmg; optional iOS target buildable from source.",
    pageUrl: "/frequency-trainer/",
    githubUrl: "https://github.com/appsscriptdev/FrequencyTrainer",
    downloadUrl:
      "https://github.com/appsscriptdev/FrequencyTrainer/releases/download/v1.0.0/FrequencyTrainer-1.0.0-macOS.dmg",
    cashtag: "$tylerneedsdollars",
    cashAppUrl: "https://cash.app/$tylerneedsdollars"
  },
  {
    name: "Mac Media Center",
    slug: "mac-media-center",
    version: "1.0.0",
    platform: "macOS 13+ (Apple Silicon & Intel)",
    license: "MIT",
    price: "$0",
    tags: ["C++20", "Metal", "VideoToolbox", "libmpv", "Google Drive", "SQLite"],
    summary:
      "Zero-backend native macOS fullscreen media center with direct Google Drive streaming, Apple Silicon VideoToolbox decoding, TMDB metadata, encrypted local credential vault, and Bluetooth controller support.",
    pageUrl: "/mac-media-center/",
    githubUrl: "https://github.com/appsscriptdev/MacMediaCenter",
    downloadUrl:
      "https://github.com/appsscriptdev/MacMediaCenter/releases/tag/v1.0.0",
    cashtag: "$tylerneedsdollars",
    cashAppUrl: "https://cash.app/$tylerneedsdollars"
  },
  {
    name: "AddATube",
    slug: "addatube",
    version: "1.0.0",
    platform: "macOS 13+ (Apple Silicon ARM64)",
    license: "MIT",
    price: "$0",
    tags: ["C++20", "JUCE 8", "AU / VST3", "Vacuum Tube DSP", "Circuit Sim"],
    summary:
      "Single-tube virtual vacuum tube circuit AU/VST3 plugin for macOS featuring 24 rare & classic tubes, zero artificial EQ, saturation-reactive glow, and a hidden Circuit Lab.",
    pageUrl: "/addatube/",
    githubUrl: "https://github.com/appsscriptdev/AddATube",
    downloadUrl:
      "https://github.com/appsscriptdev/AddATube/releases/download/v1.0.0/AddATube-Installer.dmg",
    cashtag: "$tylerneedsdollars",
    cashAppUrl: "https://cash.app/$tylerneedsdollars"
  }
];
