/**
 * Photos of the duo over the years, every one checked by eye against known shots of them.
 * Hotlinked from where they were published (official site, press, YouTube, Wikimedia) with credit.
 */

export type Frame = {
  year: number;
  /** Short label for the era. */
  title: string;
  caption: string;
  src: string;
  alt: string;
  credit: string;
  /** Where the photo was published - shown as the credit's link. */
  source: string;
  /** Focal point for cropping, CSS object-position. */
  position?: string;
};

/** Oldest first: the evolution timeline. */
export const evolution: Frame[] = [
  {
    year: 2017,
    title: "Before the name",
    caption: "The “Savage” video - Encore ABJ and Calm as two solo rappers on one track, before seedhe maut was official.",
    src: "https://i.ytimg.com/vi/_WlDwXUVdf0/maxresdefault.jpg",
    alt: "A young Encore ABJ and Calm in front of a brick wall, from the Savage music video",
    credit: "STILL · “SAVAGE” VIDEO · DESIHIPHOP",
    source: "https://www.youtube.com/watch?v=_WlDwXUVdf0",
  },
  {
    year: 2018,
    title: "The Bayaan run",
    caption: "“Shaktimaan” drops as the lead single for their debut album, comic-book panels and all.",
    src: "https://i.ytimg.com/vi/JfqZ9R1pK-w/maxresdefault.jpg",
    alt: "Comic-book panels of Encore ABJ and Calm from the Shaktimaan music video",
    credit: "STILL · “SHAKTIMAAN” VIDEO · AZADI RECORDS",
    source: "https://www.youtube.com/watch?v=JfqZ9R1pK-w",
  },
  {
    year: 2020,
    title: "Delhi's next big thing",
    caption: "Shot for Homegrown, between “101” and “Do Guna” - the run that made them the name in Delhi rap.",
    src: "https://www.vice.com/wp-content/uploads/sites/2/2020/06/1592295111894-Seedhe-Maut-by-Samrat-Nagar-_-Homegrown-9O1A0435-1.jpeg",
    alt: "Calm in glasses in front, Encore ABJ behind him, in a narrow corridor",
    credit: "PHOTO: SAMRAT NAGAR / HOMEGROWN · VIA VICE",
    source: "https://www.vice.com/en/article/india-hip-hop-rap-music-seedhe-maut/",
    position: "60% 35%",
  },
  {
    year: 2021,
    title: "The न tour",
    caption: "न out, and rooms across India shouting every word back.",
    src: "https://i.ytimg.com/vi/k4ghKNF8xOo/maxresdefault.jpg",
    alt: "A packed crowd at a seedhe maut show on the न India tour",
    credit: "STILL · ‘न TOUR’ EPISODE 1 · SEEDHE MAUT",
    source: "https://www.youtube.com/watch?v=k4ghKNF8xOo",
  },
  {
    year: 2022,
    title: "Nayaab",
    caption: "The second album, then the NH7 Weekender stage.",
    src: "https://i.ytimg.com/vi/2nR70Ej0Rk4/maxresdefault.jpg",
    alt: "Encore ABJ and Calm on a dark stage at NH7 Weekender",
    credit: "STILL · SEEDHE MAUT × NH7 WEEKENDER 2022",
    source: "https://www.youtube.com/watch?v=2nR70Ej0Rk4",
  },
  {
    year: 2023,
    title: "Lunch Break",
    caption: "30 tracks, and the pizza-slice shoot to go with it.",
    src: "https://rollingstoneindia.com/wp-content/uploads/2023/09/seedhe-maut-photoshoot-2023-Photo-Credits-Pulkit-Sharma-Courtesy-of-Azadi-Records-scaled.jpg",
    alt: "Encore ABJ in a pizza-slice outfit and Calm in grey against a pale backdrop",
    credit: "PHOTO: PULKIT SHARMA / AZADI RECORDS · VIA ROLLING STONE INDIA",
    source: "https://rollingstoneindia.com/seedhe-maut-lunch-break-mixtape-calm-encore-abj-interview/",
  },
  {
    year: 2023,
    title: "Last of the Azadi years",
    caption: "Their final shoot before leaving Azadi Records to build DL91.",
    src: "https://rollingstoneindia.com/wp-content/uploads/2023/12/seedhe-maut-photoshoot-2023-shot-by-kyabc-43-scaled.jpg",
    alt: "Encore ABJ and Calm against an orange backdrop",
    credit: "PHOTO: KYABC / AZADI RECORDS · VIA ROLLING STONE INDIA",
    source: "https://rollingstoneindia.com/seedhe-mauts-dikkat-bound-to-predict-the-duos-future/",
  },
  {
    year: 2024,
    title: "Independent",
    caption: "DL91 is theirs now. YouTube Fanfest, August 2024.",
    src: "https://upload.wikimedia.org/wikipedia/commons/5/50/SeedheMaut%28SM%29.jpg",
    alt: "Encore ABJ and Calm performing at YouTube Fanfest 2024",
    credit: "PHOTO: CALLMEHELPER · WIKIMEDIA COMMONS (CC0)",
    source: "https://commons.wikimedia.org/wiki/File:SeedheMaut(SM).jpg",
    position: "50% 40%",
  },
  {
    year: 2024,
    title: "Seedhe Maut Nation",
    caption: "Smoke, fists up, Dehradun - the punk side of desi hip-hop.",
    src: "https://rollingstoneindia.com/wp-content/uploads/2024/08/SM-DEHRADUN-7-of-36-Rishabh-Wala-960x719.jpg",
    alt: "Encore ABJ and Calm on stage in Dehradun with smoke behind them",
    credit: "PHOTO: RISHABH WALA · VIA ROLLING STONE INDIA",
    source: "https://rollingstoneindia.com/seedhe-maut-nation-desi-hip-hop-punk-moment/",
  },
  {
    year: 2025,
    title: "Elder statesmen",
    caption: "Backstage at Spotify's Rap91, as the scene's elder statesmen.",
    src: "https://rollingstoneindia.com/wp-content/uploads/2025/11/DSC1331-960x640.jpg",
    alt: "Black-and-white backstage photo of the duo raising a toast",
    credit: "PHOTO: ROLLING STONE INDIA × SPOTIFY RAP91",
    source: "https://rollingstoneindia.com/cover-story-the-future-of-indian-hip-hop-rap91-spotify-2025/",
  },
  {
    year: 2025,
    title: "Ten years",
    caption: "The SMX press shot - a decade of seedhe maut, and the 15-city India tour to mark it.",
    src: "https://rollingstoneindia.com/wp-content/uploads/2025/09/Seedhe-Maut-Press-Shots-2025-Credit-KYABC-web.jpg",
    alt: "Encore ABJ in blue and Calm in red Nike jackets against a deep red backdrop",
    credit: "PHOTO: KYABC · VIA ROLLING STONE INDIA",
    source: "https://rollingstoneindia.com/seedhe-maut-smx-tour-dates-tickets-cities/",
    position: "50% 30%",
  },
  {
    year: 2026,
    title: "World tour",
    caption: "SMX goes global - Singapore on 1 April, then Australia, the UK, Europe and North America.",
    src: "https://www.seedhemaut.com/wp-content/webp-express/webp-images/uploads/2026/06/SMX-World-Tour-New_11zon-1667x2048.jpg.webp",
    alt: "Encore ABJ and Calm in black on the orange SMX World Tour 2026 poster",
    credit: "SMX WORLD TOUR 2026 POSTER · SEEDHEMAUT.COM",
    source: "https://www.seedhemaut.com/",
    position: "50% 14%",
  },
  {
    year: 2026,
    title: "Now",
    caption: "Back on a track with KR$NA - the “BUZZ” video, shot on a rooftop above the city.",
    src: "https://i.ytimg.com/vi/EtRDi6HhCfg/maxresdefault.jpg",
    alt: "Three figures on a rooftop helipad with the city skyline behind them, under the yellow BUZZ logo",
    credit: "STILL · “BUZZ” VIDEO · SEEDHE MAUT × KR$NA",
    source: "https://www.youtube.com/watch?v=EtRDi6HhCfg",
  },
];

/** On stage - the film strip. Undated shots from the official site, plus dated press ones. */
export const live: Frame[] = [
  {
    year: 0,
    title: "Fire on stage",
    caption: "",
    src: "https://www.seedhemaut.com/wp-content/webp-express/webp-images/uploads/2025/08/Home-02-Desktop-footer-images_0000s_0001_RAW06264-Enhanced-NR-9_6_11zon.jpg.webp",
    alt: "Encore ABJ and Calm performing with a flame jet behind them",
    credit: "SEEDHEMAUT.COM",
    source: "https://www.seedhemaut.com/",
  },
  {
    year: 0,
    title: "BITS Oasis",
    caption: "",
    src: "https://www.seedhemaut.com/wp-content/webp-express/webp-images/uploads/2025/08/Home-01-Desktop-footer-images_0000s_0000_SM_BITS-OASIS-EDITED-39-copy_5_11zon.jpg.webp",
    alt: "seedhe maut on stage under white beams with their logo on the screen",
    credit: "SEEDHEMAUT.COM",
    source: "https://www.seedhemaut.com/",
  },
  {
    year: 2025,
    title: "College Rivals finale",
    caption: "",
    src: "https://rollingstoneindia.com/wp-content/uploads/2025/03/Seedhe-Maut-at-College-Rivals-Season-2-Finale-1.jpeg",
    alt: "seedhe maut on stage under yellow beams at the College Rivals finale",
    credit: "PHOTO: AMPVERSE · RS INDIA",
    source: "https://rollingstoneindia.com/gaming-in-music-seedhe-maut-thaikkudam-bridge-valorant/",
  },
  {
    year: 0,
    title: "Delhi",
    caption: "",
    src: "https://www.seedhemaut.com/wp-content/webp-express/webp-images/uploads/2025/08/Home-03-Desktop-footer-images_0000s_0002_SM-TOUR-DELHI-16-of-32_7_11zon.jpg.webp",
    alt: "A Delhi crowd under golden stage lights at a seedhe maut show",
    credit: "SEEDHEMAUT.COM",
    source: "https://www.seedhemaut.com/",
  },
  {
    year: 2024,
    title: "Dehradun",
    caption: "",
    src: "https://rollingstoneindia.com/wp-content/uploads/2024/08/SM-DEHRADUN-25-of-36-Rishabh-Wala-960x719.jpg",
    alt: "A wide shot of the stage in Dehradun lit red, with the crowd in front",
    credit: "PHOTO: RISHABH WALA · RS INDIA",
    source: "https://rollingstoneindia.com/seedhe-maut-nation-desi-hip-hop-punk-moment/",
  },
];
