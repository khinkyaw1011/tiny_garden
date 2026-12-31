# Tiny Garden

A small 3D garden game for the browser. Grow 81 plants, earn coins and find 101 animals on 20 islands.

Every island is a level: green meadow, sunny beach, snowy hill, autumn forest, starry island, candy island, wild jungle, golden desert, coral bay, rainbow sky, happy farm, blossom garden, wide savanna, dinosaur valley, koala woods, lavender hills, toy island, crystal cave, spooky manor, faraway planet. When all its animals have visited, you level up and the next island opens.

```bash
npm install
npm run dev      # play at http://localhost:5183
npm test         # check the game rules
npm run build    # typecheck and build into dist/
```

## Android app

```powershell
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
npm run android
```

This builds the game and puts the app in `tiny-garden.apk`.

Run `npm run online` afterwards to offer the new version to phones.

- Raise `versionCode` in `android/app/build.gradle` for every new version, and keep building on the same computer: a phone only updates an app that has the same signature.
- The app is signed with the computer's test key. Google Play needs its own private key.
- `capacitor.config.ts` holds the app name and id, `src/native.ts` the Back button.

## Online

- Game: https://tiny-garden-swart.vercel.app (`play-qr.png`)
- Android download: https://tiny-garden-swart.vercel.app/app (`android-qr.png`)

`npm run online` builds the game and uploads it with the last `tiny-garden.apk` to the Vercel project `tiny-garden`. The page for the download is `scripts/app-page.html`.

## Animals from Blender

The six animals of the green meadow were made in [Blender](https://www.blender.org). Each has a script in `blender/`
that builds it, and running it also makes a `.blend` file you can open to look around (not kept in Git). To change an animal, edit its script and run this in
the project folder (use the full path of `blender.exe` if it is not found):

```
blender --background --factory-startup --python-exit-code 3 --python blender/fox.py -- blender src/scene/models
```

It writes `blender/fox.blend` and `src/scene/models/fox.glb`, the file the game loads. `blender/toolkit.py` holds what
all animals share. Changes made by hand in a `.blend` file do not reach the game, and the script overwrites them.

## Where things are

- `src/game/config.ts`: every island, price, reward and time. Change the balance here.
- `src/game/logic.ts`: the rules, with no React or 3D code. Tests are next to it.
- `src/game/save.ts`: loads and repairs the save in localStorage.
- `src/scene/`: the islands (`Meadow`, `Beach`, `Snow`, `Forest`, `Star`, `Candy`, `Jungle`, `Desert`, `Coral`, `Sky`, `Farm`, `Blossom`, `Savanna`, `Dino`, `Bush`, `Lavender`, `Toy`, `Crystal`, `Spooky`, `Space`), plants and animals. `islandKit.tsx` and `animalKit.tsx` hold what the islands from level 11 on share.
- `src/ui/`: the shop, album, island map, user manual (`Guide.tsx`), tutorial and dialogs.
