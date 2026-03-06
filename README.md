# FORGE — Media Transformer

A beautiful, fully client-side FFmpeg web interface powered by [FFmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm).  
Your files **never leave your device** — everything runs in the browser.

## 🚀 Deploy to GitHub Pages

1. Create a new GitHub repository
2. Upload both files:
   - `index.html`
   - `coi-serviceworker.js`
3. Go to **Settings → Pages → Source: main branch / root**
4. Done! Your FORGE instance is live.

## ✨ Features

- **12 built-in presets**: MP4 H.264, MP4 H.265, WebM VP9, Extract MP3/AAC/FLAC, GIF, Compress, Remove Audio, Resize 720p, Repack, Trim
- **Custom FFmpeg commands** — enter any arguments you need
- **Drag & drop** or click to browse — paste from clipboard too
- **Live terminal** — real-time FFmpeg output with color-coded logs
- **Progress bar** — visual encoding progress
- **One-click download** of the processed output

## 🔧 How It Works

FFmpeg.wasm compiles FFmpeg to WebAssembly so it runs natively in the browser.  
The `coi-serviceworker.js` adds the required COOP/COEP headers via a Service Worker,  
enabling `SharedArrayBuffer` support on GitHub Pages (which doesn't allow custom headers).

## 📋 Supported Formats

Any format supported by FFmpeg.wasm:  
`MP4, MKV, MOV, AVI, WebM, MP3, AAC, FLAC, WAV, OGG, GIF, PNG, JPEG, ...`

Note: very large files (>500 MB) may hit browser memory limits.
