# Olares Desktop - Desktop (App)

A lightweight Electron-based desktop application that serves as a native wrapper for local Olares workspaces and external web content.

## Overview

Olares Desktop is a minimal Electron application that provides a native desktop shell specifically for Olares local development environments. It automatically routes URLs based on domain: URLs ending with `.olares.local` open in the app's native window, while all other URLs open in your default browser.

## Features

- **Local Olares Workspace Mode**: Connect to local Olares development environments using the `.olares.local` domain (e.g., `desktop.jan.olares.local`)
- **Smart URL Routing**: URLs ending with `.olares.local` open in the app; all other URLs open in default browser
- **System Tray Integration**: Run in the system tray with quick access to workspaces
- **Persistent Configuration**: Remembers your last connected URL across app restarts
- **Cross-Platform**: Works on macOS, Windows, and Linux

## Installation

```bash
npm install
```

## Development

```bash
npm start
```

## Building

```bash
# Package the app
npm run package

# Create installers
npm run make
```

## Usage

1. **First Launch**: The app opens the Olares Desktop UI where you can:
   - Enter a local desktop prefix (e.g., `desktop.jan`) to connect to `http://desktop.jan.olares.local`
   - Toggle to "External URL" mode to enter any web URL (e.g., `google.com`) - this creates a workspace entry

2. **Connection**: Click "Connect" to open the web content in a native desktop window

3. **URL Routing**: After connecting:
   - Any click on a link ending with `.olares.local` opens in a new window inside the app
   - Any click on a link with a different domain opens in your default browser

4. **System Tray**: After connecting, the app runs in the system tray (hidden window) with:
   - Click to show/hide the window
   - Menu options: Logout, Enable/Disable Tray, Quit

5. **Logout**: Clears all stored configuration and restarts the app

## Technical Details

- **Electron**: Version 42.3.3
- **Build Tool**: Electron Forge 7.11.2
- **Window Management**: Uses `webview` tags for embedding web content
- **Storage**: Uses `electron-store` for persistent configuration
- **UI**: Minimal HTML/CSS with Tailwind CDN
- **URL Handling**: Custom `web-contents-created` handler routes `.olares.local` URLs internally

## License

ISC
