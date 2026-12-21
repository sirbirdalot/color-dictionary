# Wada Colors

An independent offline palette browser for Sanzo Wada’s A Dictionary of Color Combinations. Inspired by [Ben Elwyn’s web edition](https://www.dictionaryofcolorcombinations.com/). [Color data](https://github.com/mattdesl/dictionary-of-colour-combinations) by Matt DesLauriers, adapted into data.js. See DATA-LICENSE.md.

## GitHub Pages

1. Extract the ZIP. Create a GitHub repository such as color-dictionary with a main branch. GitHub Pages normally makes the site public. Keep personal JSON backups outside the repository.
2. Upload the extracted files directly into the repository root and commit. No build is needed.
3. In Settings → Pages → Build and deployment choose Deploy from a branch, main and / (root). Save. Use the HTTPS URL shown by Pages once deployed.

## Android

Open the published URL in Chrome. Wait for Ready offline. In the ⋮ menu choose Add to Home screen → Install. Open the installed app once online, then try it in airplane mode. Opening index.html directly works for desktop browsing but cannot install the app.

## Favourites

In the existing desktop copy use Transfer → Export favourites. Send wada-favourites.json to the phone. Inside the installed app choose Transfer → Import favourites and select the file. Imports merge by combination number and skip duplicates. Transfers are manual in either direction. Back up before clearing browser data or changing addresses.

## Editing

Keep palette numbers stable by appending new entries to data.js. After changing any cached file, increment the version suffix in sw.js and commit it with the changes. Reopen online and reload after the new worker activates.
