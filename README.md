# AAU NA BOLAM / Video Streaming App

A web-based video conferencing application built with the Agora Web SDK. Users can select different rooms and join real-time video streams to communicate with others.

## Features

- **Room Selection:** Join predefined rooms (Room 1, Room 2, Room 3) from the main menu.
- **Real-Time Communication:** High-quality video and audio streaming powered by Agora RTC.
- **Media Controls:** Easily toggle your microphone and camera on or off during a call.
- **Leave Stream:** Leave the current room and return to the main menu with a single click.

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **WebRTC:** Agora Web SDK (`AgoraRTC_N-4.23.4.js`)
- **Icons:** Font Awesome

## Getting Started

### Prerequisites

To run this project locally and ensure media device permissions (like microphone and camera) work correctly, you should serve the files over a local web server rather than opening the HTML files directly from the file system.

### How to Run

1. Clone or download this repository.
2. Open your terminal and navigate to the project directory.
3. Start a local web server. For example, if you have Python installed, you can run:
   ```bash
   python3 -m http.server 8000
   ```
   Or if you use Node.js and have `http-server` installed:
   ```bash
   npx http-server -p 8000
   ```
4. Open your web browser and navigate to `http://localhost:8000`.
5. Select a room from the dropdown on the main page and click "Join Stream".

## Configuration

The application uses an Agora App ID and predefined tokens for rooms in `config.json`. If the tokens expire or you wish to use your own Agora project:
1. Get an App ID from the [Agora Console](https://console.agora.io/).
2. Generate temporary tokens for your channels (e.g., `room_1`, `room_2`, `room_3`).
3. Replace the `APP_ID` and `TOKEN_MAP` values in `config.json` with your own credentials (see `config.example.json`).
