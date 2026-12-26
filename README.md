# Runway Park

A landscape design project for Bursa, Türkiye, rebuilt as a park you can play in the browser.
Design by Y. Emre Gürer, Landscape Design IV.

**Play it:** https://ysfgrer.github.io/runway-park/
**QR page for a screen or projector:** https://ysfgrer.github.io/runway-park/qr.html (press F for full screen)  
**QR code:** `qr/qr.svg`, `qr/qr.png`, and an A3 poster ready to print, `qr/poster-A3.pdf`

The ground, paths, water, planting, furniture and buildings are read from `Runway_Park_70_A0_1000.dxf` (R70, detail sheets R08). One unit in the game is one metre in the drawing.

**Devir notu / handover:** [AGENTS.md](AGENTS.md). This branch, `source`, is the source code. The branch `main` is the published site.

## For the jury

1. The site opens with the film, *Holding Pattern*. Press **Sound on** to hear it or **Skip the film** to go straight to the entrance. It plays once per visit, and the entrance has a button to watch it again.
1. Press **Watch the tour**. It lasts about two minutes.
2. Press **Enter the park**. You start at the Boulevard entrance, facing the WELCOME paving.
3. Press **P** at any time to see the park from above, and again to return.
4. Press **T** for time, season, weather and **Years since planting**, which shows the trees at 1, 5, 15 and 30 years.

## Controls

| | Desktop | Phone |
|---|---|---|
| Move | W A S D | left thumb |
| Look | mouse | right thumb |
| Run, ride fast | Shift | push the stick to its edge |
| Walk on without holding a key | Q | |
| Jump, hop on the bicycle | Space (hold for higher) | arrow button |
| Brake, skid | S | pull the stick back |
| Hit or shoot in a match | click or Space | tap, or the ball button |
| Use, sit, talk | E or click | red button |
| Map, passport | M, Tab | top buttons |
| People in the park, name, greetings | K | top button |
| Leave an activity | Esc | Leave |

The interface is in English and Turkish. Progress is saved in the browser.

## Together with others

Everyone who has the site open at the same time is in the same park. You see them walk, ride and play, with their names above their heads.

- **Find them:** press **K** for the list. *Go to them* puts you next to that person. The map shows them too.
- **Walk or ride together:** stand next to somebody and press **E**. You stay at their side until you move yourself.
- **Play against each other:** go to a court where somebody is playing and press **E**. Tennis, mini tennis, badminton and table tennis are played by two, futsal by three, and any number can share a basketball round. The computer fills the empty places.
- **Do things side by side:** swings, benches, kites and model aircraft of the others are visible.
- **A room of your own:** add `?room=` and a word to the address, for example `?room=jury`. Only people with the same word meet there.
- **Alone:** *Share the park with others: Off* in the same list.

There is no server and no account. The players find each other through free public message relays (HiveMQ, shiftr.io, EMQX), and what is sent through them is encrypted against casual reading. Where the network allows it, the browsers then talk to each other directly, which means that they know each other's IP address. The relays come without a guarantee. If none of them answers, the game goes on alone.

## What you can do

| Place | Activity |
|---|---|
| Cycle hire | Ride a red bicycle for 800 m |
| Avenue | Time trial against your own best run |
| RC runway | Fly a model aircraft through rings and land on the 150 × 8 m strip |
| Flight simulator lab | Fly over the whole plan from a cockpit |
| Campus theatre | Play the piano to a full house |
| Water play | Catch twelve jets |
| Trampolines | Bounce higher than 4 m |
| Play garden | Swing above 60 degrees |
| Games lawn | Football match to three goals |
| Kite field | Fly a kite |
| Round basketball | Score at three hoops in 75 seconds |
| Three-goal futsal | Three teams, one ball. The team that concedes least wins |
| Tennis, Mini tennis, Badminton, Table tennis | Play a match against the computer or another person |
| Four entrances | Reach all four entrances by bicycle |
| Butterfly garden | Photograph five species |
| Field studio | Paint the view in front of you |
| Trial beds, Produce market | Grow a crop, then deliver it |
| Canal valve | Follow one drop through the water system |
| Entrance café | Tea while the light changes |
| Shaded worktables | Throw a paper plane |
| Meadow stage | Find four constellations |
| Around the park | A stork, seven cats, and the door cards of the campus |

Using all 28 brings a flypast.

You see the park through the eyes of the visitor. Basketball, futsal and the racket games use a camera behind the player, because the ball has to be visible.

## What is interpretation, not drawing

The drawings are two-dimensional, so some things had to be decided. Check these before presenting them as your own design decisions.

- Building heights, facades, roofs and interiors.
- Tree and shrub species, their heights and flower colours.
- Growth over time. The plan is treated as the park at 30 years. The curve before that is an estimate.
- Terrain between the levels given in the drawing.
- Trees and fields outside the sheet, the wider city, and Uludağ on the horizon.
- Added objects: the piano, easels, swings and stepping logs, stalls' produce, kites, picnics, string lights on the Gathering terrace, cats, stork and visitors.
- Hoops, goals, nets and tables on the sports courts, and the crops in the Neighbourhood plots. The courts themselves are drawn.
- The place of some activities. Paper planes, constellations and tea are not programmes in the drawing.

The project sheets are on the main menu and are not shown inside the park. The map is a picture of the 3D park taken from above. The original files were not changed.

## Run it on your computer

Needs Node.js 20 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:5199. For the finished version use `npm run build`, then `npm run preview`.
Opening `dist/index.html` directly from the disk does not work. It has to be served.

## Put it online

`tools/deploy.sh` builds the site and publishes it with GitHub Pages. It needs the GitHub command line tool, signed in.

```bash
./tools/deploy.sh
```

The built site goes to the branch `main`. The source code is on the branch `source`. The PDF, DWG and DXF are not in the repository.

The `dist` folder also works on any static host, such as Netlify, Vercel or a university server. Upload the folder as it is. If the address changes, make a new QR code:

```bash
swift tools/qr.swift https://new-address.example/ qr
```

```bash
node tools/poster.mjs
```

The address printed on the poster is text in `qr/poster.html`. The QR page is `qr.html`: copy the new `qr/qr.svg` to `src/qr/code.svg` and change the address text there.

After the first visit the park is kept in the browser and also opens without a connection.

## How it is built

| Folder | Contents |
|---|---|
| `src` | The game, in JavaScript with Three.js |
| `public/data` | Geometry made from the DXF, compressed |
| `tools` | Python scripts that turn the DXF into that data |
| `qr` | QR code and poster |
| `dist` | Built site |

`main.js` runs the game loop, menus, tour and plan view. `ground.js`, `veg.js` and `build.js` draw the park. `env.js` handles sun, sky, weather and the final image. `life.js` moves people, bicycles and animals. `scenes.js` stages everyday life, such as picnics and children in the water jets. `acts.js` holds the activities, `sports.js` the courts and matches, `plane.js` the flight model, `audio.js` all sound.

Every texture, model and sound is generated by code. There are no downloaded assets. The piano plays Mozart and Satie, both in the public domain. The evening dance tune was written for the game.

To rebuild the data after changing the DXF, run the scripts in `tools` in order, 01 to 05, then 07, which makes the files small enough for a quick start on phones. The Python packages are ezdxf, numpy, scipy, shapely, mapbox-earcut and Pillow.

Four picture settings are chosen automatically for the device and can be changed in Settings. If the frame rate drops, the resolution lowers itself.

## Project sheets

"See the sheets" on the main menu opens the seven jury sheets (`src/sheets.js`); nothing of them is shown inside the park. To replace them:

    swift tools/sheets.swift sheets.pdf pages
    python tools/08_sheets.py pages

The second step takes the student number out of the title block, because the site is public. Sizes and titles are in the list at the top of `src/sheets.js`.
