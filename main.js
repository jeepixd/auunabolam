const APP_ID = "80e64c4b918644f7a2c3e41d2d556b27";

// Replace these with actual valid tokens from Agora dashboard
const TOKEN_MAP = {
    room_1: "007eJxTYBD9Jb7zDlP8y5nmus6KLxO3crmG6WttXfWrsH2K9yevGFYFBguDVDOTZJMkS0MLMxOTNPNEo2TjVBPDFKMUU1OzJCPzPr2ujIZARobJtpeYGBkgEMRnYyjKz8+NN2RgAAD+Bh4j",
    room_2: "007eJxTYFg3M/XYv8XTlpn7pR7ideM+aLk7YM+/2DbdcsFJLyYqRF1UYLAwSDUzSTZJsjS0MDMxSTNPNEo2TjUxTDFKMTU1SzIyX6HXldEQyMhw+dw8RkYGCATx2RiK8vNz440YGAC2ACCw",
    room_3: "007eJxTYGgTP3Ok+e18xdRbWfv2z/nn6jtf1KtOMV/p7mLWU1w33a8rMFgYpJqZJJskWRpamJmYpJknGiUbp5oYphilmJqaJRmZ79XrymgIZGQwFxJkZmSAQBCfjaEoPz833piBAQCXYh8K"
};

function getRoomFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('room')?.toLowerCase() || 'main';
}

const CHANNEL = getRoomFromURL();
const TOKEN = TOKEN_MAP[CHANNEL];

if (!TOKEN) {
    alert(`No token found for room: ${CHANNEL}`);
    throw new Error(`Missing token for room "${CHANNEL}"`);
}

document.getElementById('room-name-display').innerText = `Room: ${CHANNEL}`;

const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });

window.window.localTracks = []; let window.localTracks = window.localTracks;
let remoteUsers = {};

let joinAndDisplayLocalStream = async () => {
    client.on('user-published', handleUserJoined);
    client.on('user-left', handleUserLeft);

    let UID = await client.join(APP_ID, CHANNEL, TOKEN, null);
    window.localTracks = await AgoraRTC.createMicrophoneAndCameraTracks();

    let player = `
        <div class="video-container" id="user-container-${UID}">
            <div class="video-player" id="user-${UID}"></div>
        </div>
    `;
    document.getElementById('video-streams').insertAdjacentHTML('beforeend', player);
    window.localTracks[1].play(`user-${UID}`);

    await client.publish([window.localTracks[0], window.localTracks[1]]);
};

let joinStream = async () => {
    await joinAndDisplayLocalStream();
    document.getElementById('stream-controls').style.display = 'flex';
};

let handleUserJoined = async (user, mediaType) => {
    remoteUsers[user.uid] = user;
    await client.subscribe(user, mediaType);

    if (mediaType === 'video') {
        let existingPlayer = document.getElementById(`user-container-${user.uid}`);
        if (existingPlayer) existingPlayer.remove();

        let player = `
            <div class="video-container" id="user-container-${user.uid}">
                <div class="video-player" id="user-${user.uid}"></div>
            </div>
        `;
        document.getElementById('video-streams').insertAdjacentHTML('beforeend', player);
        user.videoTrack.play(`user-${user.uid}`);
    }

    if (mediaType === 'audio') {
        user.audioTrack.play();
    }
};

let handleUserLeft = (user) => {
    delete remoteUsers[user.uid];
    document.getElementById(`user-container-${user.uid}`)?.remove();
};

let leaveAndRemoveLocalStream = async () => {
    for (let i = 0; i < window.localTracks.length; i++) {
        window.localTracks[i].stop();
        window.localTracks[i].close();
    }

    await client.leave();
    document.getElementById('stream-controls').style.display = 'none';
    document.getElementById('video-streams').innerHTML = '';
    window.location.href = 'index.html';
};

let toggleMic = async (e) => {
    let btn = e.currentTarget;

    if (window.localTracks[0].muted) {
        await window.localTracks[0].setMuted(false);
        btn.innerHTML = '<i class="fas fa-microphone"></i>';
        btn.style.backgroundColor = 'cadetblue';
        btn.setAttribute('aria-label', 'Mute microphone');
        btn.setAttribute('title', 'Mute microphone');
    } else {
        await window.localTracks[0].setMuted(true);
        btn.innerHTML = '<i class="fas fa-microphone-slash"></i>';
        btn.style.backgroundColor = '#EE4B2B';
        btn.setAttribute('aria-label', 'Unmute microphone');
        btn.setAttribute('title', 'Unmute microphone');
    }
};

let toggleCamera = async (e) => {
    let btn = e.currentTarget;

    if (window.localTracks[1].muted) {
        await window.localTracks[1].setMuted(false);
        btn.innerHTML = '<i class="fas fa-video"></i>';
        btn.style.backgroundColor = 'cadetblue';
        btn.setAttribute('aria-label', 'Turn off camera');
        btn.setAttribute('title', 'Turn off camera');
    } else {
        await window.localTracks[1].setMuted(true);
        btn.innerHTML = '<i class="fas fa-video-slash"></i>';
        btn.style.backgroundColor = '#EE4B2B';
        btn.setAttribute('aria-label', 'Turn on camera');
        btn.setAttribute('title', 'Turn on camera');
    }
};

document.addEventListener('DOMContentLoaded', joinStream);
document.getElementById('leave-btn').addEventListener('click', leaveAndRemoveLocalStream);
document.getElementById('mic-btn').addEventListener('click', toggleMic);
document.getElementById('camera-btn').addEventListener('click', toggleCamera);
