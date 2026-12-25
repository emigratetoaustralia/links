# Links page

One page with all channel links. The buttons come from `links.json`.

## Change a link

1. Open `links.json` and press the pencil (Edit).
2. Change the text between the quotes:
   - `title` - the button text
   - `note` - the small line under it (optional)
   - `id` - short English name for the click counter, for example `blog` (keep it the same)
   - `url` - must start with `https://`
   - `icon` - book, video, people, article, chat, check, pin, money, calendar or link
   - `"show": false` - hides a button without deleting it
3. Press **Commit changes**. The page updates in a few minutes.

To add a button, copy a whole `{ ... }` line. Every line in a list ends with a comma except the last.
If the file has a typing mistake, the page shows three basic links until it is fixed.
