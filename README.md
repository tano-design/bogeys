# Bogeys

Shadow cursors for [tanodsgn.com](https://tanodsgn.com). Three pink cursors live in a small radar airbase in the sidebar and fly out to point visitors at things. Desktop only.

| File | What it does |
| --- | --- |
| `embed.js` | Puts the airbase on the site. Edit `ROUTES` at the top to change where the Bogeys point and what they say. |
| `bogeys.js` | The cursors, the flying and the radar. The `FLY` numbers at the top change how they move. |
| `demo/` | Test page with guide, flock and 4 player chess. Needs a local server, for example `python3 -m http.server`, then open `/demo/`. |

## On the site

One line in Cargo > Site Settings > HTML:

```html
<script src="https://cdn.jsdelivr.net/gh/tano-design/bogeys@6d835d44117a5f6afd18fa996a26d9c97d9557ae/embed.js" defer></script>
```

The long code after the @ is the commit that goes live, so pushing here never changes the site by itself. Test a new commit on the dev site first, then use the same line on the live site.
