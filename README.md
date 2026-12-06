Boring-Fox is a startpage (with some minimal userChrome.css mods) for Firefox. It is built with [JavaScript](https://en.wikipedia.org/wiki/JavaScript) and [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS). It is for users who are just a tad bit boring.
<br>
<br>
<div align="center">

![stars](https://img.shields.io/github/stars/ycatsh/Boring-Fox?&color=2e2e2f&labelColor=202020&style=for-the-badge)
![issues-closed](https://img.shields.io/github/issues-closed/ycatsh/Boring-Fox?color=2e2e2f&labelColor=202020&style=for-the-badge)
![issues-open](https://img.shields.io/github/issues/ycatsh/Boring-Fox?color=2e2e2f&labelColor=202020&style=for-the-badge)

</div>

## Features

### Tab based bookmarks
![1](./.github/assets/home.png)
<br>
Bookmarks live in `startpage/config.js`. Add folders, links, and as many tabs as you need.

<br>

### Weather
![2](./.github/assets/weather.png)
<br>
Weather comes from [Open-Meteo](https://open-meteo.com/). No account or API key is needed. Put your rough coordinates in `startpage/config.js`.

<br>

### Toolbox
![3](./.github/assets/tools.png)
<br>
Currency rates come from [Frankfurter](https://frankfurter.dev/). No key here either. Unit conversion works offline.

<br>
<br>

## Configuration
Everything is in `startpage/config.js`:
1. `greeting`: the line by the clock.
2. `bookmarks`: tabs, folders, and links.
3. `weather`: your location and its [coordinates](https://open-meteo.com/en/docs/geocoding-api).
4. `currencies`: [ISO 4217 codes](https://api.frankfurter.dev/v1/currencies).
5. `art`: the ASCII art on each tab.

<br>
<br>

## Instructions
There are three parts. Follow all three for the look in the screenshots, or skip what you don't want.

### Custom Firefox Styling (userChrome.css mods)

1. In `about:config`, set `toolkit.legacyUserProfileCustomizations.stylesheets` to `true`.

2. In `about:profiles`, open the root directory of `default-release`. This is your profile folder.

3. Copy `chrome/` and `startpage/` into it.

### Custom homepage/startpage (as newtab too)

1. Find your Firefox directory. Snap and Flatpak installs won't work.
- Linux: `whereis firefox` (usually `/usr/lib/firefox`)
- Windows: `C:\Program Files\Mozilla Firefox`
- MacOS: `/Applications/Firefox.app/Contents/Resources`

2. In `defaults/pref`, create `autoconfig.js`:
    ```javascript
    //
    pref("general.config.filename", "autoconfig.cfg");
    pref("general.config.obscure_value", 0);
    pref("general.config.sandbox_enabled", false);
    ```

3. Two directories up, in the Firefox directory, create `autoconfig.cfg`. Set `newTabURL` to your `startpage/index.html` (like `file:///<path_to_profile_folder>/startpage/index.html`):
    ```javascript
    //
    var {classes:Cc,interfaces:Ci,utils:Cu} = Components;

    try {
    ChromeUtils.defineESModuleGetters(this, {
      AboutNewTab: "resource:///modules/AboutNewTab.sys.mjs",
    });
    var newTabURL = "file:///PATH_TO_YOUR_INDEX.html"; // Add the path to your index.html file here
    AboutNewTab.newTabURL = newTabURL;
    } catch(e){Cu.reportError(e);} // report errors in the Browser Console
    ```

4. In Firefox settings, set the homepage to 'Custom URLs' and paste the same path.

5. Restart Firefox.

### Colors

Install [Firefox Color](https://addons.mozilla.org/en-US/firefox/addon/firefox-color/) and apply the [theme colors](https://color.firefox.com/?theme=XQAAAAKEAwAAAAAAAABBKYhm849SCicxcUUSqiuG_ebZUZXOFqq-xzYqmKAKYyDZnHmbjO_VoNYUbmDc3gyZbFcmGEcSMfG8ny6dpdlnCVFOUqWQLLOzXX9FMWXkGoYmv23LdNR0bxjv21c6KuertwF-2DfJrieaJoQiNFgzILPpf7JMvqJC3-4gCbd-jB8szjUT20cXTTEvNV51fgMppmUS9oPJ17SnB84E6hdIg0ll2YYSCofK4P2Komedrb2jIs6b2I2_217C1iobfQ8vbPNz5whJrWZPuzNOFL60yNcXibipXbZddNhCNiBUOfxwgsjHhJAOwGsvPRjpul33ZP4dYjkM1-8zDfX4JS4iS0xZcyahdrJi_th_tTbCnhfq3sfXFkNthF2fVUAyyU8fpCb6uVF3xaPr_Z2Be1xlSY_2pCchjmuvnVCoBOCyxxOBQ5ltOt5eskg0zSl47hr4LP9g8E1MyzfhxxGwW4zU5j1ZRW_bBajyUw3VDGublCv9KsT1). Or make your own.

<br>

## Fonts

The fonts ship with the theme: [Minecraftia](https://www.dafont.com/minecraftia.font), [Fira Mono](https://fonts.google.com/specimen/Fira+Mono), and [Roboto](https://fonts.google.com/specimen/Roboto). To use others, change the `@font-face` rules at the top of `startpage/static/style.css`.

<br>

## ASCII Art

I made the graph. The rest come from:

- **Retro Car**  
  Source: [asciiart.website](https://asciiart.website/index.php?art=transportation/cars) (#5 on the page)

- **Cat on Moon**  
  Source: [textArt.sh](https://textart.sh/topic/moon) (#16 on the page)

<br>
<br>

## Other Themes
If you want something simpler then there are older themes in `other-themes/`. They are light and plain.
