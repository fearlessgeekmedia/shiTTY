# shiTTY Terminal

shiTTY Terminal is a joke terminal emulator created as a vibe-coded experiment using Electron, React, and xterm.js. It features a brutalist, high-contrast aesthetic with intentional retro visual artifacts.

**Warning:** This terminal is a joke. It is not recommended for serious work, production environments, or anything involving critical data. Use at your own risk.

## Compatibility Warning: Musl vs. Glibc

This application is built using Electron and native C++ modules that are linked against **glibc**. 

- **Glibc Systems (Arch, Ubuntu, Fedora, etc.):** Works out of the box.
- **Musl Systems (Chimera Linux, Alpine, etc.):** This application will **not** work natively. You must run it within a `chroot`, a `systemd-nspawn` container, or a `distrobox` environment containing a glibc-based distribution.

## Prerequisites

- Node.js (v18 or higher)
- npm
- Native build tools (make, gcc/g++, python)
- A Glibc-based Linux environment

## Build Instructions

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd shitty
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Rebuild native modules:**
    Ensure `node-pty` is compiled for your specific glibc environment:
    ```bash
    npx electron-rebuild -f -w node-pty
    ```

4.  **Build the application:**
    ```bash
    # To build an unpacked directory:
    npm run build
    
    # To build a portable AppImage:
    npx electron-builder
    ```

## Installation (Glibc Systems)

To install shiTTY Terminal globally on a glibc-based system:

1.  **Make the AppImage executable:**
    ```bash
    chmod +x release/shitty-0.0.1.AppImage
    ```

2.  **Move to your local path:**
    ```bash
    mkdir -p ~/.local/bin
    cp release/shitty-0.0.1.AppImage ~/.local/bin/shitty
    ```

3.  **Desktop Integration:**
    To add shiTTY Terminal to your application menu, create a desktop file at `~/.local/share/applications/shitty.desktop`:
    ```ini
    [Desktop Entry]
    Name=shiTTY Terminal
    Exec=/home/<your-user>/.local/bin/shitty --no-sandbox
    Type=Application
    Categories=Utility;TerminalEmulator;
    Comment=A vibe-coded joke terminal.
    ```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Run Packaged Version
```bash
shitty --disable-gpu --no-sandbox
```

## Technical Stack

- **Framework:** Electron
- **Frontend:** React (TypeScript)
- **Terminal Rendering:** xterm.js
- **PTY Management:** node-pty
- **Build Tool:** Vite
