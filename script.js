// Default volume and quick check that Howler loaded
const DEFAULT_VOLUME = 0.7;
let isHowlerReady = typeof Howl !== "undefined";

function getLibraryStatus(loaded) {
  if (loaded) {
    return "Howler.js is ready.";
  }
  return "Howler.js failed to load.";
} 

console.log(getLibraryStatus(isHowlerReady));

// Class for each track and its Howler audio controls
class SoundTrack {
  constructor(title, audioSrc, volume = DEFAULT_VOLUME) {
    this.title = title;
    this.audioSrc = audioSrc;
    this.volume = volume;

  // Adapted from Howler.js docs (howlerjs.com)
  this.howl = new Howl({
      src: [this.audioSrc],
      volume: this.volume,
    });
    // End of Howler.js example
  }
  
  playTrack() {
    this.howl.play();
    return `Playing: ${this.title}`;
  }

  stopTrack() {
    this.howl.stop();
    return `Stopped: ${this.title}`;
  }
}

const playlist = [];
let trackCounter = 1;

// Adds a new track to the array with push
function addTrackToList(list, title, audioSrc) {
  const newTrack = new SoundTrack(title, audioSrc, DEFAULT_VOLUME);
  list.push(newTrack);
  return newTrack;
}

// Removes the last track with pop if the list is not empty
function removeLastTrack(list) {
  if (list.length === 0) {
    return "Playlist is already empty.";
  }
  const removedTrack = list.pop();
  return `Removed last track: ${removedTrack.title}`;
}

// Renders the list on the page and adds a play button per track
function renderPlaylist(list) {
  const trackListEl = document.getElementById("track-list");
  if (!trackListEl) {
    return;
  }

  trackListEl.innerHTML = "";

  if (list.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "No tracks in playlist yet.";
    trackListEl.appendChild(emptyItem);
    return;
  }

  list.forEach((track, index) => {
    const item = document.createElement("li");
    item.textContent = `#${index + 1} - ${track.title} `;

    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.textContent = "Play";
    playBtn.addEventListener("click", () => {
      console.log(track.playTrack());
    });

    item.appendChild(playBtn);
    trackListEl.appendChild(item);
  });
}

addTrackToList(playlist, "Sample Beat 1", "audio/track1.mp3");
addTrackToList(playlist, "Sample Beat 2", "audio/track2.mp3");

if (playlist.length > 0) {
  console.log("First track in array:", playlist[0].title);
}

renderPlaylist(playlist);

// Hooks up the main control buttons on the page
const playFirstBtn = document.getElementById("play-first-btn");
const stopAllBtn = document.getElementById("stop-all-btn");
const addTrackBtn = document.getElementById("add-track-btn");
const removeLastBtn = document.getElementById("remove-last-btn");

if (playFirstBtn) {
  playFirstBtn.addEventListener("click", () => {
    if (playlist.length === 0) {
      console.log("No tracks available to play.");
      return;
    }
    console.log(playlist[0].playTrack());
  });
}

if (stopAllBtn) {
  stopAllBtn.addEventListener("click", () => {
    // Stop every track in the playlist using a loop
    for (let i = 0; i < playlist.length; i++) {
      playlist[i].stopTrack();
    }
    Howler.stop();
    console.log("Stopped all tracks.");
  });
}

if (addTrackBtn) {
  addTrackBtn.addEventListener("click", () => {
    trackCounter += 1;
    const trackTitle = `Bonus Track ${trackCounter}`;
    addTrackToList(playlist, trackTitle, "audio/track1.mp3");
    renderPlaylist(playlist);
  });
}  

if (removeLastBtn) {
  removeLastBtn.addEventListener("click", () => {

if (playlist.length > 0) {
      const lastTrack = playlist[playlist.length - 1];
      lastTrack.stopTrack();
    }
    console.log(removeLastTrack(playlist));
    renderPlaylist(playlist);
  });
}
