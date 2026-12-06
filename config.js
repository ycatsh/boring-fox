// Boring Fox configuration

const CONFIG = {
  greeting: "Better not be slackin cuz it's already",

  // Bookmarks
  bookmarks: [
    {
      Daily: {
        Mail: "https://mail.google.com/",
        Calendar: "https://calendar.google.com/",
        Drive: "https://drive.google.com/",
        Maps: "https://www.google.com/maps",
      },
      Dev: {
        GitHub: "https://github.com/",
        MDN: "https://developer.mozilla.org/",
        "Stack Overflow": "https://stackoverflow.com/",
      },
      Social: {
        Reddit: "https://www.reddit.com/",
        "Hacker News": "https://news.ycombinator.com/",
      },
      Media: {
        YouTube: "https://www.youtube.com/",
        Netflix: "https://www.netflix.com/",
        Spotify: "https://open.spotify.com/",
      },
      Tools: {
        Desmos: "https://www.desmos.com/calculator",
        VirusTotal: "https://www.virustotal.com/",
      },
      Games: {
        Lichess: "https://lichess.org/",
        "Chess.com": "https://www.chess.com/",
      },
    },
    {
      Learn: {
        Wikipedia: "https://en.wikipedia.org/",
        arXiv: "https://arxiv.org/",
      },
      News: {
        Reuters: "https://www.reuters.com/",
        "BBC News": "https://www.bbc.com/news",
      },
      Firefox: {
        "Add-ons": "https://addons.mozilla.org/",
        "Firefox Color": "https://color.firefox.com/",
      },
    },
  ],

  // Weather settings
  // https://open-meteo.com/en/docs/geocoding-api
  weather: {
    location: "London, UK",
    latitude: 51.5072,
    longitude: -0.1276,
  },

  // ISO 4217 codes
  // https://api.frankfurter.dev/v1/currencies
  currencies: ["USD", "EUR", "GBP", "JPY", "INR"],

  // ASCII art per tab
  art: {
    home: String.raw`
                       __________________
                     _/ ||                ~-_
                   ,/   //       /~-       /  ~-_  ________----------//
 -----------------/-----------------\-------------------____________//
O--------------  /               ~~^ |                             | ~|
}======{--------\____________________|_____________________________|  |
\===== / /~~~\ \ \                   |         ____________________|-~
 \----|  \___/ ||--------------------'----------|  \____/ //
______'.______.'________________________________'._______.'____________
`,
    weather: String.raw`
                 ░░░░░░░░░░
             ░░░░          ░░
         ░░░░            ░░
       ░░              ░░
     ░░              ░░      ██      ██
   ░░              ░░        ██████████
   ░░              ░░      ██████████████
 ░░              ░░        ██████████████
 ░░              ░░          ██████████
 ░░            ░░              ██████
░░              ░░                ██
░░              ░░              ██████
░░              ░░            ██████████
░░              ░░            ██████████
░░                ░░          ██████████
 ░░              ░░      ██████████████████
 ░░                ░░  ██████████████████████  ░░
 ░░                  ░░██████████████████████░░░░
   ░░                  ░░██████████████████░░  ░░
   ░░                    ░░░░██████████░░░░    ░░
     ░░                      ░░░░░░░░░░        ░░
       ░░                                    ░░
         ░░                              ░░░░
           ░░░░                      ░░░░
               ░░░░░░          ░░░░░░██
                     ░░░░░░░░░░    ████
                                ████
`,
    tools: String.raw`
1.000 |- - - - - - - - - - - - - - -.... - - - - - - - -..- - -
      |                            /    ..             .  .
      |                           /      \
      |                          /        .           .    .
      |                         /          .
      |                        /            \
      |                       /              .        .
      |                      .                              .
      |                                        .
      |\                    .                       .
0.505 |-\- - - - - - - - - /- - - - - - - - - - - - - - - - - -
      |__\________________/____________________________________
   [0, 0]                          1.000              2.000
`,
  },
};
