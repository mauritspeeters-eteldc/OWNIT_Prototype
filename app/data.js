/* OWNIT — sample dataset (Tyler, the Creator catalog inspired by Figma examples) */
window.OWNIT_DATA = (function () {
  const cover = (a, b) => `linear-gradient(135deg, ${a}, ${b})`;
  const services = ["Spotify", "Apple Music", "YouTube Music", "Deezer", "Tidal"];

  const releases = [
    {
      id: "chromakopia",
      name: "Chromakopia",
      type: "Album",
      artist: "Tyler, the Creator",
      cover: cover("#0B6E3D", "#0E8A4D"),
      date: "Jan 10, 2025",
      streams: 66866902,
      revenue: 74023,
      services,
      tracks: [
        { n: 1, title: "St. Chroma", feat: "feat. Daniel Caesar", duration: "3:13", streams: 8943221, revenue: 19038, top: "Spotify",
          credits: { performed: "Tyler, the Creator, Daniel Caesar", written: "Tyler, the Creator, Daniel Caesar", produced: "Tyler, the Creator" },
          perPlatform: [
            { svc: "Spotify", streams: 3601837, rev: 9043 },
            { svc: "Apple Music", streams: 2901837, rev: 6038 },
            { svc: "YouTube Music", streams: 2001837, rev: 2234 },
            { svc: "Deezer", streams: 601837, rev: 936 },
          ],
        },
        { n: 2, title: "Rah Tah Tah", duration: "2:48", streams: 7220110, revenue: 14302, top: "Spotify",
          credits: { performed: "Tyler, the Creator", written: "Tyler, the Creator", produced: "Tyler, the Creator" },
          perPlatform: [
            { svc: "Spotify", streams: 3220110, rev: 8093 },
            { svc: "Apple Music", streams: 2500000, rev: 4209 },
            { svc: "YouTube Music", streams: 1100000, rev: 1452 },
            { svc: "Deezer", streams: 400000, rev: 548 },
          ],
        },
        { n: 3, title: "Noid", duration: "3:34", streams: 9442100, revenue: 18093, top: "Spotify",
          credits: { performed: "Tyler, the Creator", written: "Tyler, the Creator", produced: "Tyler, the Creator" },
        },
        { n: 4, title: "Darling, I", feat: "ft. Teezo Touchdown", duration: "3:51", streams: 6121034, revenue: 11210, top: "Apple Music",
          credits: { performed: "Tyler, the Creator, Teezo Touchdown", written: "Tyler, the Creator, Teezo Touchdown", produced: "Tyler, the Creator" },
        },
        { n: 5, title: "Hey Jane", duration: "4:20", streams: 5012230, revenue: 9210, top: "Spotify",
          credits: { performed: "Tyler, the Creator", written: "Tyler, the Creator", produced: "Tyler, the Creator" },
        },
        { n: 6, title: "I Killed You", duration: "3:32", streams: 4123221, revenue: 7042, top: "Spotify" },
        { n: 7, title: "Judge Judy", duration: "4:01", streams: 5410022, revenue: 8920, top: "Spotify" },
        { n: 8, title: "Sticky", feat: "feat. GloRilla, Sexyy Red, Lil Wayne", duration: "4:11", streams: 12110203, revenue: 22030, top: "Spotify" },
      ],
    },
    {
      id: "wolf",
      name: "Wolf",
      type: "EP",
      artist: "Fontaines DC",
      cover: cover("#D8C7B0", "#A4806B"),
      date: "Nov 18, 2024",
      streams: 21902236,
      revenue: 43130,
      services,
    },
    {
      id: "ithink",
      name: "I think",
      type: "Single",
      artist: "Maggie Rogers",
      cover: cover("#F2C7C7", "#D49A9A"),
      date: "Oct 12, 2024",
      streams: 76542102,
      revenue: 94384,
      services,
    },
    {
      id: "running",
      name: "Running out of time",
      type: "Single",
      artist: "Olivia Dean",
      cover: cover("#E9D8A0", "#B89764"),
      date: "Sep 4, 2024",
      streams: 18432563,
      revenue: 37493,
      services,
    },
    {
      id: "igor",
      name: "Igor's Theme",
      type: "Single",
      artist: "Skepta",
      cover: cover("#F4D3B4", "#E2A57A"),
      date: "Aug 5, 2024",
      streams: 24743936,
      revenue: 48411,
      services,
    },
    {
      id: "flowerboy",
      name: "Flower Boy",
      type: "Album",
      artist: "Tame Impala",
      cover: cover("#F39C12", "#C26A0E"),
      date: "Dec 8, 2023",
      streams: 103028874,
      revenue: 116943,
      services,
    },
    {
      id: "seeyou",
      name: "See you again",
      type: "Single",
      artist: "Charli XCX",
      cover: cover("#F2A07A", "#B95C40"),
      date: "Nov 9, 2023",
      streams: 44103432,
      revenue: 62004,
      services,
    },
  ];

  // Net revenue trend over 12 months (random-ish but stable)
  const months = ["Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan"];
  const trend = [54000, 62000, 58000, 71000, 78000, 81000, 89000, 95000, 92000, 102000, 118000, 124000];

  return { releases, trend, months };
})();
