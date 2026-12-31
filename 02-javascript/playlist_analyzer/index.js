// class representing a song in a playlist
class Song {

    // properties for the song's title, artist, and duration
    id;
    title;
    artist;
    genre;
    duration;
    playCount;

    // constructor for creating a new Song instance
    constructor(id, title, artist, genre, duration, playCount) {
        this.id = id;
        this.title = title;
        this.artist = artist;
        this.genre = genre;
        this.duration = duration;
        this.playCount = playCount;
    }
}

// playlist array of Song instances
const playlist = [
    new Song(1, "Idol", "YOASOBI", "J-pop", 300, 50),
    new Song(2, "Buttai Ni Tatte", "YOASOBI", "J-Rock", 400, 23),
    new Song(3, "Encore", "YOASOBI", "Ballad", 500, 30),
    new Song(4, "LOST MY MIND IN PARIS", "Faouzia", "Vintage Pop", 300, 20),
    new Song(5, "ORNAMENT", "Faouzia", "Ballad", 400, 19),
    new Song(6, "DON'T EVER LEAVE ME", "Faouzia", "Pop", 500, 15),
    new Song(7, "Nakalaan", "Sunkissed Lola", "Ballad", 300, 100),
    new Song(8, "Atin Ang Walang Hanggan", "Sunkissed Lola", "Indie Pop", 400, 25)
];

// formatted playlist display function
function displayPlaylist(playlist) {
    console.log("========== MY PLAYLIST ==========\n");
    console.log(`Total songs: ${playlist.length}`);
    for (const song of playlist) {
        console.log(`${song.title} by ${song.artist} (${song.genre}) - ${formatDuration(song.duration)} - ${song.playCount} plays`);
    }
}

console.log("\n");

//converts seconds to minutes and seconds
function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

displayPlaylist(playlist);

// calculates the total duration of all songs in the playlist
function getTotalDuration(playlist) {
    return playlist.reduce((total, song) => total + song.duration, 0);
}


// calculates average duration of all songs in the playlist
function getAverageDuration(playlist) {
    return getTotalDuration(playlist) / playlist.length;
}


// gets total plays
function getTotalPlays(playlist) {
    return playlist.reduce((total, song) => total + song.playCount, 0);
}


// gets total listening time in seconds
function getTotalListeningTime(playlist) {
    return playlist.reduce((total, song) => total + (song.duration * song.playCount), 0);
}


// displays playlist statistics
function displayPlaylistStats(playlist) {
    console.log("\n========== PLAYLIST STATISTICS ==========\n");
    console.log(`Total songs: ${playlist.length}`);
    console.log(`Total playlist duration: ${formatDuration(getTotalDuration(playlist))}`);
    console.log(`Average playlist duration: ${formatDuration(getAverageDuration(playlist))}`);
    console.log(`Total playlist plays: ${getTotalPlays(playlist)}`);
    console.log(`Total playlist listening time: ${formatDuration(getTotalListeningTime(playlist))}`);
}

displayPlaylistStats(playlist);