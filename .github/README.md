# NovaFox

The NovaFox studio sites: **https://novafox.fr** (apps, about, contact, privacy) and **https://play.novafox.fr** (games).

Both sites are generated from this repo. Edit `tools/content.js` (apps and games, English and French), `src/style.css`, `src/site.js` or the page templates in `tools/build.js`, then run:

```
node tools/build.js
```

It writes `site/` (novafox.fr, published to GitHub Pages on every push to `main`) and `play/` (play.novafox.fr). `play/` is its own git repo, [LukaLaurent/novafox-play](https://github.com/LukaLaurent/novafox-play), published from its `main` branch: commit and push inside `play/` after a build. Preview locally with `node tools/serve.js site 5240` or `node tools/serve.js play 5241`.

Set `hidden: true` on an app in `tools/content.js` to keep it off the sites (Veyra for now). MoonVault is not listed and is only reached at moonvault.novafox.fr.

DNS at IONOS: four A records on `@` to GitHub Pages (185.199.108.153 to .111), CNAME `www`, `play`, `buzzworks`, `planizo`, `hexline`, `emberhelm` and `moonvault` to `lukalaurent.github.io`. `src/ads.txt` authorizes Google AdSense for the domain.
