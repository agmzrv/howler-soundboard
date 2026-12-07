const DEFAULT_VOLUME = 0.7;
let isHowlerReady = typeof Howl !== "undefined";

function getLibraryStatus(loaded) {
  if (loaded) {
    return "Howler.js is ready.";
  }
  return "Howler.js failed to load.";
}

console.log(getLibraryStatus(isHowlerReady));
