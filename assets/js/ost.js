
(()=>{"use strict";
const root=document.querySelector("#ostDock");if(!root)return;
const $=id=>document.getElementById(id);
const audio=$("ostAudio"),seek=$("ostSeek"),volume=$("ostVolume"),panel=$("ostPanel");
const themes={
 "main": {
  "place": "메인 테마",
  "cover": "playground.webp",
  "color": "#eb9db7",
  "symbol": "flower"
 },
 "gate": {
  "place": "학교 정문",
  "cover": "gate.webp",
  "color": "#f0ba8d",
  "symbol": "bell"
 },
 "classroom": {
  "place": "교실",
  "cover": "classroom.webp",
  "color": "#8fc8ee",
  "symbol": "pencil"
 },
 "corridor": {
  "place": "복도",
  "cover": "corridor.webp",
  "color": "#eed18a",
  "symbol": "sun"
 },
 "library": {
  "place": "도서관",
  "cover": "library.webp",
  "color": "#c8ae90",
  "symbol": "book"
 },
 "club": {
  "place": "동아리실",
  "cover": "club-room.webp",
  "color": "#bb9deb",
  "symbol": "note"
 },
 "cafeteria": {
  "place": "급식실",
  "cover": "cafeteria.webp",
  "color": "#f3a76e",
  "symbol": "meal"
 },
 "cafe": {
  "place": "카페",
  "cover": "cafe.webp",
  "color": "#c99f85",
  "symbol": "cup"
 },
 "park": {
  "place": "공원",
  "cover": "park.webp",
  "color": "#9dcc9d",
  "symbol": "leaf"
 },
 "pc": {
  "place": "PC방",
  "cover": "pc-room.webp",
  "color": "#75c9ed",
  "symbol": "gamepad"
 },
 "room": {
  "place": "개인 방",
  "cover": "bedroom.webp",
  "color": "#aba5e5",
  "symbol": "moon"
 },
 "rooftop": {
  "place": "옥상",
  "cover": "rooftop.webp",
  "color": "#f4ab91",
  "symbol": "cloud"
 },
 "living": {
  "place": "아파트 거실",
  "cover": "living-room.webp",
  "color": "#e1c48a",
  "symbol": "house"
 },
 "stairs": {
  "place": "중앙 계단",
  "cover": "stairs.webp",
  "color": "#b2c9e2",
  "symbol": "steps"
 },
 "auditorium": {
  "place": "강당",
  "cover": "auditorium.webp",
  "color": "#e9bc70",
  "symbol": "spotlight"
 },
 "playground": {
  "place": "운동장",
  "cover": "playground.webp",
  "color": "#80c6a0",
  "symbol": "ball"
 },
 "teachers": {
  "place": "교무실",
  "cover": "teachers-office.webp",
  "color": "#95b7c6",
  "symbol": "pen"
 },
 "principal": {
  "place": "교장실",
  "cover": "principal-office.webp",
  "color": "#c4b08c",
  "symbol": "clock"
 },
 "lounge": {
  "place": "라운지",
  "cover": "lounge.webp",
  "color": "#a6c8ce",
  "symbol": "sofa"
 },
 "store": {
  "place": "매점·자판기",
  "cover": "school-store.webp",
  "color": "#edbf85",
  "symbol": "snack"
 },
 "nurse": {
  "place": "보건실",
  "cover": "nurse-office.webp",
  "color": "#a6d7c5",
  "symbol": "cross"
 },
 "restroom": {
  "place": "화장실",
  "cover": "restroom.webp",
  "color": "#9bcfdf",
  "symbol": "drop"
 },
 "snackshop": {
  "place": "분식집",
  "cover": "snack-shop.webp",
  "color": "#ef9a88",
  "symbol": "bowl"
 },
 "cinema": {
  "place": "영화관",
  "cover": "cinema.webp",
  "color": "#b49ade",
  "symbol": "film"
 },
 "karaoke": {
  "place": "노래방",
  "cover": "karaoke.webp",
  "color": "#e99bce",
  "symbol": "mic"
 },
 "clothing": {
  "place": "옷가게",
  "cover": "clothing-store.webp",
  "color": "#d6a9bd",
  "symbol": "shirt"
 },
 "convenience": {
  "place": "편의점",
  "cover": "convenience-store.webp",
  "color": "#a9ce91",
  "symbol": "bag"
 }
};
const tracks=[
 {
  "theme": "main",
  "title": "Wholesome",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Wholesome.mp3",
   "https://upload.wikimedia.org/wikipedia/commons/f/f2/Wholesome_by_Kevin_MacLeod.ogg"
  ],
  "source": "https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1900022",
  "credit": "Wholesome — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "gate",
  "title": "Winds Embrace",
  "artist": "PeriTune",
  "sources": [
   "https://peritune.com/music/Peritune_Winds_Embrace.mp3"
  ],
  "source": "https://peritune.com/blog/2024/12/03/winds_embrace/",
  "credit": "Winds Embrace — PeriTune (peritune.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "classroom",
  "title": "Afternoon Garden",
  "artist": "PeriTune",
  "sources": [
   "https://peritune.com/music/PerituneMaterial_Afternoon_Garden.mp3"
  ],
  "source": "https://peritune.com/freematerial_list/",
  "credit": "Afternoon Garden — PeriTune (peritune.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "corridor",
  "title": "Laid Back3",
  "artist": "PeriTune",
  "sources": [
   "https://peritune.com/music/PerituneMaterial_Laid_Back3.mp3"
  ],
  "source": "https://peritune.com/freematerial_list/",
  "credit": "Laid Back3 — PeriTune (peritune.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "stairs",
  "title": "Local Forecast",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Local%20Forecast.mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/music.html?keywords=Local%20Forecast",
  "credit": "Local Forecast — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "auditorium",
  "title": "Carefree",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Carefree.mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/music.html?keywords=Carefree",
  "credit": "Carefree — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "cafeteria",
  "title": "Mealtime Rag",
  "artist": "PeriTune",
  "sources": [
   "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a8/%E3%80%90%E7%84%A1%E6%96%99%E3%83%95%E3%83%AA%E3%83%BCBGM%E3%80%91%E3%81%BB%E3%81%AE%E3%81%BC%E3%81%AE%E3%81%A8%E3%81%97%E3%81%9F%E3%83%A9%E3%82%B0%E3%82%BF%E3%82%A4%E3%83%A0%E3%80%8CMealtime_Rag%E3%80%8D.opus/%E3%80%90%E7%84%A1%E6%96%99%E3%83%95%E3%83%AA%E3%83%BCBGM%E3%80%91%E3%81%BB%E3%81%AE%E3%81%BC%E3%81%AE%E3%81%A8%E3%81%97%E3%81%9F%E3%83%A9%E3%82%B0%E3%82%BF%E3%82%A4%E3%83%A0%E3%80%8CMealtime_Rag%E3%80%8D.opus.mp3",
   "https://commons.wikimedia.org/wiki/Special:FilePath/%E3%80%90%E7%84%A1%E6%96%99%E3%83%95%E3%83%AA%E3%83%BCBGM%E3%80%91%E3%81%BB%E3%81%AE%E3%81%BC%E3%81%AE%E3%81%A8%E3%81%97%E3%81%9F%E3%83%A9%E3%82%B0%E3%82%BF%E3%82%A4%E3%83%A0%E3%80%8CMealtime_Rag%E3%80%8D.opus"
  ],
  "source": "https://commons.wikimedia.org/wiki/File:%E3%80%90%E7%84%A1%E6%96%99%E3%83%95%E3%83%AA%E3%83%BCBGM%E3%80%91%E3%81%BB%E3%81%AE%E3%81%BC%E3%81%AE%E3%81%A8%E3%81%97%E3%81%9F%E3%83%A9%E3%82%B0%E3%82%BF%E3%82%A4%E3%83%A0%E3%80%8CMealtime_Rag%E3%80%8D.opus",
  "credit": "Mealtime Rag — PeriTune (Wikimedia Commons audio)",
  "license": "https://creativecommons.org/licenses/by/3.0/",
  "licenseName": "CC BY 3.0 (원곡 CC BY 4.0)"
 },
 {
  "theme": "club",
  "title": "Breeze4",
  "artist": "PeriTune",
  "sources": [
   "https://peritune.com/music/PerituneMaterial_Breeze4.mp3"
  ],
  "source": "https://peritune.com/freematerial_list/",
  "credit": "Breeze4 — PeriTune (peritune.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "playground",
  "title": "Life of Riley",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Life%20of%20Riley.mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/music.html?keywords=Life%20of%20Riley",
  "credit": "Life of Riley — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "rooftop",
  "title": "Recollection",
  "artist": "PeriTune",
  "sources": [
   "https://peritune.com/music/PerituneMaterial_Recollection.mp3"
  ],
  "source": "https://peritune.com/recollection/",
  "credit": "Recollection — PeriTune (peritune.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "library",
  "title": "Memories6 (Piano)",
  "artist": "PeriTune",
  "sources": [
   "https://peritune.com/music/PerituneMaterial_Memories6_Piano.mp3"
  ],
  "source": "https://peritune.com/freematerial_list/",
  "credit": "Memories6 (Piano) — PeriTune (peritune.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "teachers",
  "title": "Deliberate Thought",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Deliberate%20Thought.mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/music.html?keywords=Deliberate%20Thought",
  "credit": "Deliberate Thought — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "principal",
  "title": "Gymnopedie No. 1",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Gymnopedie%20No%201.mp3",
   "https://commons.wikimedia.org/wiki/Special:FilePath/Gymnopedie_No._1_(ISRC_USUAN1100787).mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100787",
  "credit": "Gymnopedie No. 1 — Erik Satie; Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "lounge",
  "title": "Porch Swing Days - slower",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Porch%20Swing%20Days%20-%20slower.mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/music.html?keywords=Porch%20Swing%20Days%20-%20slower",
  "credit": "Porch Swing Days - slower — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "store",
  "title": "Monkeys Spinning Monkeys",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Monkeys%20Spinning%20Monkeys.mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/music.html?keywords=Monkeys%20Spinning%20Monkeys",
  "credit": "Monkeys Spinning Monkeys — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "nurse",
  "title": "Meditation Impromptu 01",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Meditation%20Impromptu%2001.mp3",
   "https://commons.wikimedia.org/wiki/Special:FilePath/Meditation_Impromptu_01_(ISRC_USUAN1100163).mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100163",
  "credit": "Meditation Impromptu 01 — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "restroom",
  "title": "Sneaky Snitch",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Sneaky%20Snitch.mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/music.html?keywords=Sneaky%20Snitch",
  "credit": "Sneaky Snitch — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "snackshop",
  "title": "Wallpaper",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Wallpaper.mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/music.html?keywords=Wallpaper",
  "credit": "Wallpaper — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "cafe",
  "title": "Teatime",
  "artist": "PeriTune",
  "sources": [
   "https://peritune.com/music/PerituneMaterial_Teatime.mp3"
  ],
  "source": "https://peritune.com/freematerial_list/",
  "credit": "Teatime — PeriTune (peritune.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "cinema",
  "title": "Mesmerize",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Mesmerize.mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/music.html?keywords=Mesmerize",
  "credit": "Mesmerize — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "karaoke",
  "title": "Happy Alley",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Happy%20Alley.mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/music.html?keywords=Happy%20Alley",
  "credit": "Happy Alley — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "pc",
  "title": "Laid Back3 (Retro)",
  "artist": "PeriTune",
  "sources": [
   "https://peritune.com/music/PerituneMaterial_Laid_Back3_Retro.mp3"
  ],
  "source": "https://peritune.com/freematerial_list/",
  "credit": "Laid Back3 (Retro) — PeriTune (peritune.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "clothing",
  "title": "Fluffing a Duck",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Fluffing%20a%20Duck.mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/music.html?keywords=Fluffing%20a%20Duck",
  "credit": "Fluffing a Duck — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "convenience",
  "title": "Daily Beetle",
  "artist": "Kevin MacLeod",
  "sources": [
   "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Daily%20Beetle.mp3"
  ],
  "source": "https://incompetech.com/music/royalty-free/music.html?keywords=Daily%20Beetle",
  "credit": "Daily Beetle — Kevin MacLeod (incompetech.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "park",
  "title": "Petite Walk",
  "artist": "PeriTune",
  "sources": [
   "https://peritune.com/music/Peritune_Petite_Walk.mp3"
  ],
  "source": "https://peritune.com/petite_walk/",
  "credit": "Petite Walk — PeriTune (peritune.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 },
 {
  "theme": "living",
  "title": "Positive3",
  "artist": "PeriTune",
  "sources": [
   "https://upload.wikimedia.org/wikipedia/commons/d/d0/%E3%80%90%E7%84%A1%E6%96%99%E3%83%95%E3%83%AA%E3%83%BCBGM%E3%80%91%E3%81%BB%E3%81%AE%E3%81%BC%E3%81%AE%E3%81%A8%E3%81%97%E3%81%9F%E6%97%A5%E5%B8%B8BGM%E3%80%8CPositive3%E3%80%8D.opus",
   "https://commons.wikimedia.org/wiki/Special:FilePath/%E3%80%90%E7%84%A1%E6%96%99%E3%83%95%E3%83%AA%E3%83%BCBGM%E3%80%91%E3%81%BB%E3%81%AE%E3%81%BC%E3%81%AE%E3%81%A8%E3%81%97%E3%81%9F%E6%97%A5%E5%B8%B8BGM%E3%80%8CPositive3%E3%80%8D.opus"
  ],
  "source": "https://commons.wikimedia.org/wiki/File:%E3%80%90%E7%84%A1%E6%96%99%E3%83%95%E3%83%AA%E3%83%BCBGM%E3%80%91%E3%81%BB%E3%81%AE%E3%81%BC%E3%81%AE%E3%81%A8%E3%81%97%E3%81%9F%E6%97%A5%E5%B8%B8BGM%E3%80%8CPositive3%E3%80%8D.opus",
  "credit": "Positive3 — PeriTune (Wikimedia Commons audio)",
  "license": "https://creativecommons.org/licenses/by/3.0/",
  "licenseName": "CC BY 3.0 (원곡 CC BY 4.0)"
 },
 {
  "theme": "room",
  "title": "RainDrop",
  "artist": "PeriTune",
  "sources": [
   "https://peritune.com/music/PerituneMaterial_RainDrop.mp3"
  ],
  "source": "https://peritune.com/freematerial_list/",
  "credit": "RainDrop — PeriTune (peritune.com)",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "licenseName": "CC BY 4.0"
 }
];
const iconPaths={
 "bell": "<path d=\"M7 13Q7 5 16 5Q25 5 25 13V20L29 25H3L7 20Z\" fill=\"COLOR\" stroke=\"#fff\" stroke-width=\"1.4\"/><path d=\"M13 26Q16 32 19 26\" fill=\"COLOR\" stroke=\"#fff\"/><circle cx=\"16\" cy=\"3\" r=\"2\" fill=\"#fff\"/>",
 "pencil": "<path d=\"M5 22L20 7L26 13L11 28L3 29Z\" fill=\"COLOR\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M20 7L23 4Q25 2 27 4L29 6Q31 8 29 10L26 13Z\" fill=\"#ffd2df\" stroke=\"#fff\"/><path d=\"M5 22L11 28L3 29Z\" fill=\"#ffe1b0\"/><path d=\"M3 29L4 25L7 28Z\" fill=\"#465366\"/>",
 "gamepad": "<path d=\"M9 8H23Q27 8 29 14L31 23Q32 28 27 28L20 22H12L5 28Q0 28 1 23L3 14Q5 8 9 8Z\" fill=\"COLOR\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M9 12V20M5 16H13\" stroke=\"#1c2a3e\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"23\" cy=\"13\" r=\"1.8\" fill=\"#fff\"/><circle cx=\"26\" cy=\"17\" r=\"1.8\" fill=\"#fff\"/>",
 "meal": "<circle cx=\"16\" cy=\"16\" r=\"10\" fill=\"COLOR\" stroke=\"#fff\" stroke-width=\"1.5\"/><circle cx=\"16\" cy=\"16\" r=\"6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.2\"/><path d=\"M3 3V12M1 3V8Q1 11 3 11Q5 11 5 8V3M3 12V29M29 3Q25 5 25 12H29V29\" stroke=\"#fff\" fill=\"none\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>",
 "house": "<path d=\"M4 15L16 4L28 15V28H4Z\" fill=\"COLOR\" stroke=\"#fff\" stroke-width=\"1.4\"/><path d=\"M1 16L16 2L31 16\" stroke=\"#fff\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M13 28V19H20V28\" fill=\"#fff3d9\"/><path d=\"M7 17H11V21H7Z\" fill=\"#fff\"/>",
 "cloud": "<path d=\"M7 25Q0 24 2 17Q3 11 9 12Q10 5 17 5Q24 5 25 13Q31 13 31 19Q31 25 25 25Z\" fill=\"COLOR\" stroke=\"#fff\" stroke-width=\"1.5\"/>",
 "flower": "<g fill=\"#ffd5e3\" stroke=\"#d5759b\" stroke-width=\".8\"><path d=\"M16 14C8 9 11 1 16 5C21 1 24 9 16 14Z\"/><path d=\"M16 14C8 9 11 1 16 5C21 1 24 9 16 14Z\" transform=\"rotate(72 16 16)\"/><path d=\"M16 14C8 9 11 1 16 5C21 1 24 9 16 14Z\" transform=\"rotate(144 16 16)\"/><path d=\"M16 14C8 9 11 1 16 5C21 1 24 9 16 14Z\" transform=\"rotate(216 16 16)\"/><path d=\"M16 14C8 9 11 1 16 5C21 1 24 9 16 14Z\" transform=\"rotate(288 16 16)\"/></g><circle cx=\"16\" cy=\"16\" r=\"3.1\" fill=\"#f6cf87\"/><circle cx=\"16\" cy=\"16\" r=\"1.2\" fill=\"#a95a76\"/>",
 "book": "<path d=\"M3 6Q10 3 16 8Q22 3 29 6V25Q22 22 16 27Q10 22 3 25Z\" fill=\"COLOR\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M16 8V27\" stroke=\"#fff\" stroke-width=\"1.5\"/>",
 "note": "<path d=\"M12 5V22C5 18 1 27 7 29C13 31 16 26 16 22V11L26 8V19C19 15 15 24 21 26C27 28 30 23 30 19V2Z\" fill=\"COLOR\" stroke=\"#fff\"/>",
 "sun": "<circle cx=\"16\" cy=\"16\" r=\"8\" fill=\"COLOR\" stroke=\"#fff\"/><path d=\"M16 1V5M16 27V31M1 16H5M27 16H31M5 5L8 8M24 24L27 27M27 5L24 8M8 24L5 27\" stroke=\"COLOR\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>",
 "leaf": "<path d=\"M28 3Q32 23 15 27Q4 29 4 18Q4 7 28 3Z\" fill=\"COLOR\" stroke=\"#fff\"/><path d=\"M5 28L23 9\" stroke=\"#fff\" stroke-width=\"1.5\"/>",
 "cup": "<path d=\"M4 9H23V21Q23 27 13 27Q4 27 4 21Z\" fill=\"COLOR\" stroke=\"#fff\"/><path d=\"M23 11Q31 11 29 18Q28 21 23 21M1 29H27\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\"/>",
 "moon": "<path d=\"M21 2A14 14 0 1 0 30 22A13 13 0 0 1 21 2Z\" fill=\"COLOR\" stroke=\"#fff\"/>",
 "star": "<path d=\"M16 2L20 11L30 12L23 19L25 29L16 24L7 29L9 19L2 12L12 11Z\" fill=\"COLOR\" stroke=\"#fff\"/>",
 "steps": "<path d=\"M3 26H11V19H19V12H28V5H31V29H3Z\" fill=\"COLOR\" stroke=\"#fff\" stroke-width=\"1.4\"/>",
 "spotlight": "<path d=\"M4 6L17 2L21 12L8 16Z\" fill=\"COLOR\" stroke=\"#fff\"/><path d=\"M12 17L27 30H3Z\" fill=\"COLOR\" opacity=\".65\"/><path d=\"M12 17L27 30\" stroke=\"#fff\"/>",
 "ball": "<circle cx=\"16\" cy=\"16\" r=\"13\" fill=\"#fff\" stroke=\"COLOR\" stroke-width=\"2\"/><path d=\"M16 9L22 13L20 20H12L10 13ZM16 9V3M22 13L28 10M20 20L25 26M12 20L7 26M10 13L4 10\" stroke=\"#3c5863\" fill=\"COLOR\" stroke-width=\"1.5\"/>",
 "pen": "<path d=\"M4 27L8 18L24 2L30 8L14 24Z\" fill=\"COLOR\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M4 27L8 18L14 24Z\" fill=\"#eee5d2\"/>",
 "clock": "<circle cx=\"16\" cy=\"16\" r=\"13\" fill=\"COLOR\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M16 6V16L23 20\" stroke=\"#fff\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>",
 "sofa": "<path d=\"M5 15V9Q5 5 9 5H23Q27 5 27 9V15\" fill=\"COLOR\" stroke=\"#fff\"/><path d=\"M3 13Q0 13 1 18L3 25H29L31 18Q32 13 29 13Q25 13 25 18H7Q7 13 3 13Z\" fill=\"COLOR\" stroke=\"#fff\"/><path d=\"M6 25V29M26 25V29\" stroke=\"#fff\" stroke-width=\"2\"/>",
 "snack": "<path d=\"M6 4H26L24 28H8Z\" fill=\"COLOR\" stroke=\"#fff\"/><path d=\"M7 8H25M8 24H24\" stroke=\"#fff\"/><circle cx=\"16\" cy=\"16\" r=\"4\" fill=\"#fff\"/>",
 "cross": "<rect x=\"3\" y=\"3\" width=\"26\" height=\"26\" rx=\"6\" fill=\"COLOR\" stroke=\"#fff\"/><path d=\"M13 7H19V13H25V19H19V25H13V19H7V13H13Z\" fill=\"#fff\"/>",
 "drop": "<path d=\"M16 2Q29 16 27 22Q25 30 16 30Q5 30 5 22Q5 16 16 2Z\" fill=\"COLOR\" stroke=\"#fff\" stroke-width=\"1.5\"/>",
 "bowl": "<path d=\"M2 13H30Q28 27 16 27Q4 27 2 13Z\" fill=\"COLOR\" stroke=\"#fff\"/><path d=\"M10 5L20 13M15 3L25 13M10 29H22\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "film": "<rect x=\"3\" y=\"7\" width=\"26\" height=\"20\" rx=\"3\" fill=\"COLOR\" stroke=\"#fff\"/><path d=\"M3 13H29M7 7V13M14 7V13M21 7V13M7 21V27M14 21V27M21 21V27\" stroke=\"#fff\"/><path d=\"M13 14L21 18L13 22Z\" fill=\"#fff\"/>",
 "mic": "<rect x=\"10\" y=\"2\" width=\"12\" height=\"19\" rx=\"6\" fill=\"COLOR\" stroke=\"#fff\"/><path d=\"M6 15V17Q6 25 16 25Q26 25 26 17V15M16 25V30M10 30H22\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "shirt": "<path d=\"M10 4L3 8L1 16L8 19L10 15V29H22V15L24 19L31 16L29 8L22 4Q16 10 10 4Z\" fill=\"COLOR\" stroke=\"#fff\" stroke-width=\"1.4\"/>",
 "bag": "<path d=\"M5 10H27L29 29H3Z\" fill=\"COLOR\" stroke=\"#fff\"/><path d=\"M11 12V7Q11 2 16 2Q21 2 21 7V12\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\"/>"
};
function thumb(t){return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">'+iconPaths[t.symbol].replaceAll("COLOR",t.color)+'</svg>')+'")'}
let stored={};try{stored=JSON.parse(localStorage.getItem("geumseong-ost-v1")||"{}")||{}}catch{}
let index=0,repeat=stored.repeat!==false,sourceIndex=0,wantsPlay=false,enabled=stored.enabled!==false,awaitGesture=false,playAttempt=0,lastVolume=typeof stored.lastVolume==="number"&&stored.lastVolume>0&&stored.lastVolume<=1?stored.lastVolume:typeof stored.volume==="number"&&stored.volume>0&&stored.volume<=1?stored.volume:.3;
const persist=()=>{try{localStorage.setItem("geumseong-ost-v1",JSON.stringify({index,repeat,volume:audio.volume,muted:audio.muted,lastVolume,enabled}))}catch{}};
const format=t=>Number.isFinite(t)?Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0"):"0:00";
const setFill=(el,n)=>{const p=Math.min(100,Math.max(0,n));el.style.setProperty("--fill",p+"%");if(el===seek)el.style.setProperty("--seek-offset",(16*(1-2*p/100))+"px")};
function status(t=""){const e=$("ostStatus");e.textContent=t;e.hidden=!t}
function renderTracks(){const list=$("ostTracks");list.replaceChildren();tracks.forEach((track,i)=>{const theme=themes[track.theme],b=document.createElement("button");b.type="button";b.className="ost-track";b.setAttribute("aria-pressed",String(i===index));const img=document.createElement("img");img.src="./assets/images/facilities/"+theme.cover;img.alt="";img.loading="lazy";const label=document.createElement("span");label.textContent=theme.place;const small=document.createElement("small");small.textContent=track.title;label.append(small);b.append(img,label);b.addEventListener("click",()=>{if(i!==index)load(i,enabled);else if(enabled&&audio.paused)start()});list.append(b)})}
function load(i,play=false){playAttempt++;awaitGesture=false;wantsPlay=false;audio.pause();index=i;sourceIndex=0;const t=tracks[index],theme=themes[t.theme];root.style.setProperty("--ost-accent",theme.color);root.style.setProperty("--ost-thumb",thumb(theme));$("ostCover").src="./assets/images/facilities/"+theme.cover;$("ostCover").alt=theme.place;$("ostPlace").textContent=theme.place;$("ostTitle").textContent=t.title;$("ostArtist").textContent=t.artist;$("ostSource").href=t.source;$("ostSource").textContent=t.credit;$("ostLicense").href=t.license;$("ostLicense").textContent=t.licenseName;seek.value=0;seek.disabled=true;setFill(seek,0);$("ostElapsed").textContent="0:00";$("ostDuration").textContent="0:00";status();audio.src=t.sources[0];audio.load();renderTracks();$("ostPrev").disabled=tracks.length<2;$("ostNext").disabled=tracks.length<2;persist();if(play)start()}
function start(){if(!enabled)return;const attempt=++playAttempt;wantsPlay=true;awaitGesture=false;status();if(audio.ended)audio.currentTime=0;audio.play().then(()=>{if(attempt!==playAttempt)return;awaitGesture=false;status();playbackUI()}).catch(e=>{if(attempt!==playAttempt||!enabled||e.name==="AbortError")return;if(e.name==="NotAllowedError"){awaitGesture=true;wantsPlay=false;status("브라우저가 자동재생을 차단했습니다. 화면을 한 번 클릭하거나 재생 버튼을 눌러 주세요.");playbackUI();return}if(sourceIndex>=tracks[index].sources.length-1){wantsPlay=false;status("음원을 재생할 수 없습니다. 다시 재생해 주세요.");playbackUI()}})}
function playbackUI(){const playing=!audio.paused&&!audio.ended;root.dataset.playing=String(playing);$("ostPlay").textContent=playing?"Ⅱ":"▶";$("ostPlay").setAttribute("aria-label",playing?"일시정지":"재생");$("ostEnabled").textContent=enabled?"음악 ON":"음악 OFF";$("ostEnabled").setAttribute("aria-pressed",String(enabled));$("ostLaunchText").textContent=awaitGesture&&enabled?"OST 재생하기":"금성고 OST"}
function progress(){const d=audio.duration,valid=Number.isFinite(d)&&d>0;seek.disabled=!valid;const p=valid?audio.currentTime/d:0;seek.value=Math.round(p*1000);setFill(seek,p*100);$("ostElapsed").textContent=format(audio.currentTime);$("ostDuration").textContent=format(d);seek.setAttribute("aria-valuetext",format(audio.currentTime)+" / "+format(d))}
function updateVolume(){const silent=audio.muted||audio.volume===0;const actual=silent?0:Math.round(audio.volume*100);volume.value=actual;setFill(volume,actual);$("ostVolumeText").textContent=actual+"%";volume.setAttribute("aria-valuetext",actual+"%");$("ostMute").setAttribute("aria-pressed",String(silent));$("ostMute").textContent=silent?"소리 켜기":"음소거";if(!silent)lastVolume=audio.volume;persist()}
audio.volume=typeof stored.volume==="number"&&Number.isFinite(stored.volume)?Math.max(0,Math.min(1,stored.volume)):.3;audio.muted=stored.muted===true;audio.loop=repeat;
$("ostRepeat").setAttribute("aria-pressed",String(repeat));
$("ostOpen").addEventListener("click",()=>{panel.hidden=!panel.hidden;$("ostOpen").setAttribute("aria-expanded",String(!panel.hidden));if(awaitGesture&&enabled)start()});
$("ostClose").addEventListener("click",()=>{panel.hidden=true;$("ostOpen").setAttribute("aria-expanded","false");$("ostOpen").focus()});
$("ostPlay").addEventListener("click",()=>{if(audio.paused||audio.ended){enabled=true;persist();start()}else{enabled=false;awaitGesture=false;wantsPlay=false;playAttempt++;audio.pause();persist();status();playbackUI()}});
$("ostEnabled").addEventListener("click",()=>{enabled=!enabled;persist();if(enabled)start();else{awaitGesture=false;wantsPlay=false;playAttempt++;audio.pause();status();playbackUI()}});
function resumeAfterGesture(e){if(!e.isTrusted||!awaitGesture||!enabled||root.contains(e.target))return;start()}document.addEventListener("click",resumeAfterGesture);
$("ostPrev").addEventListener("click",()=>load((index+tracks.length-1)%tracks.length,enabled));
$("ostNext").addEventListener("click",()=>load((index+1)%tracks.length,enabled));
$("ostRepeat").addEventListener("click",()=>{repeat=!repeat;audio.loop=repeat;$("ostRepeat").setAttribute("aria-pressed",String(repeat));persist()});
$("ostMute").addEventListener("click",()=>{if(audio.muted||audio.volume===0){audio.volume=lastVolume;audio.muted=false}else{lastVolume=audio.volume;audio.muted=true}updateVolume()});
volume.addEventListener("input",()=>{const v=Number(volume.value)/100;audio.volume=v;audio.muted=v===0;if(v>0)lastVolume=v;updateVolume()});
seek.addEventListener("input",()=>{if(Number.isFinite(audio.duration)&&audio.duration>0){audio.currentTime=Number(seek.value)/1000*audio.duration;progress()}});
["timeupdate","loadedmetadata","durationchange","seeked"].forEach(e=>audio.addEventListener(e,progress));
["play","pause","ended","playing"].forEach(e=>audio.addEventListener(e,playbackUI));
audio.addEventListener("ended",()=>{if(!repeat&&tracks.length>1&&enabled){load((index+1)%tracks.length,true)}else if(!repeat){wantsPlay=false;playbackUI()}});
audio.addEventListener("error",()=>{if(sourceIndex+1<tracks[index].sources.length){audio.src=tracks[index].sources[++sourceIndex];audio.load();if(wantsPlay)start()}else{wantsPlay=false;status("음원 연결을 확인해 주세요.");playbackUI()}});
const creditsList=$("ostAllCredits");if(creditsList){tracks.forEach(t=>{const p=document.createElement("p");p.style.margin="6px 0";const a=document.createElement("a");a.href=t.source;a.target="_blank";a.rel="noopener noreferrer";a.textContent=themes[t.theme].place+" · "+t.credit;const l=document.createElement("a");l.href=t.license;l.target="_blank";l.rel="noopener noreferrer";l.textContent=t.licenseName;a.style.textDecoration=l.style.textDecoration="underline";p.append(a,document.createElement("br"),l);creditsList.append(p)})}
load(0,false);updateVolume();playbackUI();if(enabled)start();
})();
