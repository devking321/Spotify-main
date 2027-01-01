let songs = [];
let track = 0;
let play = document.querySelector("#play");
let nextsong = document.querySelector("#nextsong");
let previoussong = document.querySelector("#previoussong");
let songinfo = document.querySelector(".songinfo");
let songduration = document.querySelector(".songduration");
let songUl = document.querySelector(".songlist").getElementsByTagName("ul")[0];
let currentsong = new Audio();
let hamburger = document.querySelector(".hamburger");
let menu = document.querySelector(".left-side");
let close = document.querySelector(".close");

function formatTime(totalSeconds) {
  const total = Math.floor(totalSeconds);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

// async function getSongs() {
//   let a = await fetch("http://127.0.0.1:3002/songs/");
//   let res = await a.text();

//   let div = document.createElement("div");
//   div.innerHTML = res;
//   let data = div.getElementsByTagName("a");

//   for (let index = 0; index < data.length; index++) {
//     const element = data[index];
//     if (element.href.endsWith(".mp3")) {
//       // songs.push(element.href);
//       songs.push(decodeURIComponent(element.href.split("/").pop()));
//     }
//   }
//   return songs;
// }

//FETCH SONGS

async function getSongs() {
  const res = await fetch("/songs.json");
  return await res.json();
}

const playmusic = (currenttrack) => {
  currentsong.src = "songs/" + currenttrack;
  currentsong.play();
  songinfo.innerHTML = currenttrack;
  songduration.innerHTML = "00 : 00";
};

// MAIN FUNCTION

async function main() {
  songs = await getSongs();

  //   console.log(songs[0]);

  for (song of songs) {
    let aa = decodeURIComponent(song.split("/").pop());

    songUl.innerHTML =
      songUl.innerHTML +
      `<li class="musicinfo">
              <img class="invert" src="svgs/music.svg" alt="">
              <div class="info">
                <div>${aa}</div>
                <div>JALAL</div>
              </div>

              <div id="playtrack"><img class="invert" src="svgs/play.svg" alt=""></div>
            </li>`;
  }
  //   console.log(songUl);

  Array.from(
    document.querySelector(".songlist").getElementsByTagName("li"),
  ).forEach((e) => {
    e.addEventListener("click", (f) => {
      playmusic(e.querySelector(".info").firstElementChild.innerHTML.trim());
      play.src = "svgs/pause.svg";
    });
  });

  play.addEventListener("click", (e) => {
    if (currentsong.paused) {
      currentsong.play();
      play.src = "svgs/pause.svg";
    } else {
      play.src = "svgs/play.svg";
      currentsong.pause();
    }
  });

  currentsong.addEventListener("timeupdate", () => {
    const current = formatTime(currentsong.currentTime);
    const duration = formatTime(currentsong.duration || 0);

    document.querySelector(".songduration").textContent =
      `${current} / ${duration}`;
    // console.log(currentsong.currentTime/ currentsong.duration * 100)
    document.querySelector(".circle").style.left =
      (currentsong.currentTime / currentsong.duration) * 100 + "%";
  });

  document.querySelector(".seekbar").addEventListener("click", (e) => {
    let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    document.querySelector(".circle").style.left = percent + "%";
    currentsong.currentTime = (currentsong.duration * percent) / 100;
  });

  // PLAY PREVIOUS SONG
  previoussong.addEventListener("click", () => {
    let index = songs.indexOf(
      decodeURIComponent(currentsong.src.split("/").pop()),
    );
    if (index - 1 >= 0) {
      playmusic(songs[index - 1]);
      play.src = "svgs/pause.svg";
    }
  });

  // PLAY NEXT SONG
  nextsong.addEventListener("click", () => {
    let index = songs.indexOf(
      decodeURIComponent(currentsong.src.split("/").pop()),
    );
    if (index + 1 < songs.length) {
      playmusic(songs[index + 1]);
      play.src = "svgs/pause.svg";
    }
  });
}
main();

//OPEN MENU

let closer = false;

hamburger.addEventListener("click", (e) => {
  menu.style.left = "1px";
  closer = true;
});

//CLOSE MENU

close.addEventListener("click", (e) => {
  menu.style.left = "-100%";
});

document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
    menu.style.left = "-100%";
  }
});
