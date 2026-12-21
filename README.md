# f26-atelier1-examples

Example sketches for Atelier 1 (Fall 2026). p5.js 2.x with [p5-phone](https://npuckett.github.io/p5-phone/examples/homepage/).
Published with GitHub Pages. The index of every example is
https://digitalfuturesocadu.github.io/f26-atelier1-examples/ and each folder opens on a phone at
`https://digitalfuturesocadu.github.io/f26-atelier1-examples/<folder>/`.

## Start here: run these on your own computer

You do not need to install anything except VS Code and the Live Server extension.
Every example loads p5.js from the web.

1. Clone this repo into `Documents/GitHub`. In GitHub Desktop: **File → Clone Repository → URL**,
   paste `https://github.com/DigitalFuturesOCADU/f26-atelier1-examples.git`. Or in VS Code:
   **Clone Git Repository** and paste the same address.
2. Open the folder in VS Code. Say yes when it offers the recommended extensions.
3. Find an example folder, right-click its `index.html`, and choose **Open with Live Server**.
4. The microphone works on your laptop. Motion sensors do not, because a laptop has none.
   To run an example on your phone, open its link on the
   [examples site](https://digitalfuturesocadu.github.io/f26-atelier1-examples/).

Each example is one folder with its own `index.html` and `sketch.js`. Read `sketch.js` first.

Open an example from the examples site on your laptop and a QR code of it appears in the top
right corner. Scan it to open the same example on your phone. This is p5-phone's
`showDesktopQr()`. It stays hidden on a phone, in the web editor and on Live Server, because
those addresses would not open on a phone.

**Do not edit inside this folder. Copy.** Copy an example folder into your own project and change
it there. If you change files here, the next pull can collide with your changes. Pull often:
new examples arrive with every class.

Setting up VS Code, GitHub and your own project is covered in the
[setup guide](https://digitalfuturesocadu.github.io/vsCodeSetup/guide/).

## Class 2 · Motion to image

One image, one motion input per sketch. Read them in order.

| Sketch | Motion → image | Web editor |
| --- | --- | --- |
| [01-load-image](class-02/motion-to-image/01-load-image/) | none: load with `async` / `await` and fit to the screen | [open](https://editor.p5js.org/npuckett/sketches/kzj_dZckP) |
| [02-tilt-to-scale](class-02/motion-to-image/02-tilt-to-scale/) | `rotationX` → size | [open](https://editor.p5js.org/npuckett/sketches/Z5I5kjEuvn) |
| [03-shake-to-filter](class-02/motion-to-image/03-shake-to-filter/) | `deviceShaken()` → `filter()` | [open](https://editor.p5js.org/npuckett/sketches/lVgmS7scx) |
| [04-move-to-spin](class-02/motion-to-image/04-move-to-spin/) | acceleration → spin speed | [open](https://editor.p5js.org/npuckett/sketches/nxdCFWpuh) |

## Class 3 · Animated GIFs

[class-03/gif-controls/](class-03/gif-controls/) is a three-tab page: **GIF Info**
inspects one GIF frame by frame, with a frame strip and controls for speed,
direction and frame range; **Code & Examples** lists the methods and the full
source of every sketch below; **Interaction Examples** runs them side by side so
they can be compared. Choosing a GIF at the top reloads every example with it,
and the file never leaves the browser.

Each example is its own sketch in its own folder with its own copy of the GIF.
Two canvases must never share one loaded GIF: each canvas that draws it steps
its frame clock again, which is what broke the Fall 2025 version of this page.
Open a folder on a phone to run it full screen.

| Sketch | Method | What it does |
| --- | --- | --- |
| [01-frames](class-03/gif-controls/01-frames/) | `numFrames()`, `getCurrentFrame()` | counts the frames and shows which one is on |
| [02-play-pause](class-03/gif-controls/02-play-pause/) | `play()`, `pause()` | tap to stop and start |
| [03-next-frame](class-03/gif-controls/03-next-frame/) | `setFrame()` | tap for the next frame |
| [04-scrub](class-03/gif-controls/04-scrub/) | `setFrame()`, `map()` | drag across to scrub |
| [05-speed](class-03/gif-controls/05-speed/) | `delay()` | tap for the next speed |
| [06-reset](class-03/gif-controls/06-reset/) | `reset()` | tap to go back to the start |
| [07-zones](class-03/gif-controls/07-zones/) | all of the above | three bands, one control each |
| [08-tilt-to-frame](class-03/gif-controls/08-tilt-to-frame/) | `setFrame()`, `rotationY` | phone: tilt scrubs the frames |
| [09-shake-to-advance](class-03/gif-controls/09-shake-to-advance/) | `setFrame()`, `deviceShaken()` | phone: each shake is one frame |

The demo folders' `index.html` carries a short script that lets the reference page
pass another GIF in with `?gif=`. It is safe to delete from a copied sketch.

## Class 3 · Image Sequences

[class-03/image-sequences/](class-03/image-sequences/) is the same idea as a GIF, but
each frame is its own JPG in a `frames/` folder, named `001.jpg`, `002.jpg` and so on.
Photos keep their colour, and the folder is six to nine times smaller than the same
frames as one GIF. The page explains why, how to make frames with ffmpeg, and how the
code fits together.

The sequences are loaded and drawn by [Sequencer](https://github.com/ertdfgcvb/Sequencer)
by Andreas Gysin (MIT licence), from jsDelivr, pinned to commit `0fdc153`. The photos
come from its examples, cropped and resized to 720 px. 01 and 02 use Sequencer by
itself. In 03 to 06 Sequencer draws on a canvas underneath and a see-through p5 canvas
on top reads the phone and calls `seq.drawImage(n)`. Sequencer is a module, so each
`index.html` imports it and hands it on as `window.Sequencer`. In `03-tilt-to-turn`
the frames are renumbered so that the middle one, `038.jpg`, faces the viewer.

| Sketch | Input → sequence | What it does |
| --- | --- | --- |
| [01-load-and-play](class-03/image-sequences/01-load-and-play/) | none: `playMode: 'auto'` | loads 116 sky photos with a progress bar, then plays forward and back |
| [02-drag-to-turn](class-03/image-sequences/02-drag-to-turn/) | `playMode: 'drag'` | the library's own drag turns the pig |
| [03-tilt-to-turn](class-03/image-sequences/03-tilt-to-turn/) | `rotationY` → photo | phone: tilt turns the pig |
| [04-turn-on-the-table](class-03/image-sequences/04-turn-on-the-table/) | `rotationZ` → photo | phone: flat on the table, turn it like a dial |
| [05-shake-to-spin](class-03/image-sequences/05-shake-to-spin/) | `deviceShaken()` → speed | phone: the marble spins, then slows |
| [06-tilt-to-run-time](class-03/image-sequences/06-tilt-to-run-time/) | `rotationY` → speed | phone: tip to run the clouds forward or back |

## Class 3 · Images from an API

[class-03/shake-for-a-new-image/](class-03/shake-for-a-new-image/) has no image file of
its own. Each shake asks the [Dog API](https://dog.ceo/dog-api/) for the address of a
random photo, loads it, and scales it to fill the screen. It extends Daniel Shiffman's
[p5.js 2.0 Loading a Sequence](https://editor.p5js.org/codingtrain/sketches/lQxT7PTKC)
with `deviceShaken()` and a cover fit for a portrait screen.

It is also where the point of `async` and `await` shows: the fetch is stopped at each
`await`, but `draw()` never stops, so the wait gets a loading screen of its own instead
of a frozen canvas.

| Sketch | Method | Web editor |
| --- | --- | --- |
| [shake-for-a-new-image](class-03/shake-for-a-new-image/) | `loadJSON()`, `loadImage()`, `deviceShaken()` | [open](https://editor.p5js.org/npuckett/sketches/wGvIdnPqy) |

This one needs no image upload in the web editor: every photo comes from the API.

## Class 4 · Sound to image

One sound input, one image or GIF output per sketch. Read them in order. Each one asks a
different question of the sound: how loud, when, what kind, which one, what was said.

Sketches 01 to 04 end with the same microphone block. Copy it whole into your own sketch.
It keeps the microphone out of the speaker and checks `window.micOpen`, which is only true
while sound is really arriving (`window.micEnabled` turns true on the tap even when the person
says no). Every sketch also has a finger fallback. The GIFs load from the Class 3 library by web address, so a copied
sketch runs anywhere with no files to upload. Change the one `gifFile` line to use your own.

| Sketch | Sound → image | What it does | Web editor |
| --- | --- | --- | --- |
| [01-level-to-frame](class-04/sound-to-image/01-level-to-frame/) | level → `setFrame()` | How loud it is picks the frame. Clap, hum, blow. | [open](https://editor.p5js.org/npuckett/sketches/Kiu99oef9) |
| [02-clap-to-step](class-04/sound-to-image/02-clap-to-step/) | onset → next frame | Each sound that crosses the line is one frame. A rhythm becomes the walk. | [open](https://editor.p5js.org/npuckett/sketches/HXPQv7Df-) |
| [03-hold-and-silence](class-04/sound-to-image/03-hold-and-silence/) | duration → `play()` / `pause()` | Plays only after three quiet seconds. One variable flips it to a held sound. | [open](https://editor.p5js.org/npuckett/sketches/CJALUHvLY) |
| [04-two-bands](class-04/sound-to-image/04-two-bands/) | `p5.FFT` low and high → size and tint | A hum sets the size, a whistle sets the colour. The spectrum is drawn along the bottom. | [open](https://editor.p5js.org/npuckett/sketches/fU8GwfNHz) |
| [05-label-to-image](class-04/sound-to-image/05-label-to-image/) | ml5 sound classifier label → which GIF | Runs on the built-in word model until you paste in a Teachable Machine link. | [open](https://editor.p5js.org/npuckett/sketches/e5BKKMXcJ) |
| [06-word-to-image](class-04/sound-to-image/06-word-to-image/) | spoken word → GIF command | Speech as a trigger. Reacts in the middle of a sentence. | [open](https://editor.p5js.org/npuckett/sketches/wnzOiFz5W) |
| [07-sentence-to-image](class-04/sound-to-image/07-sentence-to-image/) | finished sentence → copies, speed, tint | Speech as material. Word count, word length and tone set the picture. | [open](https://editor.p5js.org/npuckett/sketches/_-kiGZNVP) |
| [08-raise-to-listen](class-04/sound-to-image/08-raise-to-listen/) | tilt opens the mic, level → `delay()` | Motion and sound together. Raised, the heart listens and your voice sets its speed. Flat, it is deaf. | [open](https://editor.p5js.org/npuckett/sketches/QGxSV8I-D) |
| [09-holder-and-room](class-04/sound-to-image/09-holder-and-room/) | tilt → `setFrame()`, level → shake | Motion and sound together. The holder steers the robot, the room's noise disturbs it. | [open](https://editor.p5js.org/npuckett/sketches/phPd-czOb) |
| [demo-pitch-to-frame](class-04/sound-to-image/demo-pitch-to-frame/) | hummed note → `setFrame()` | A look ahead. Finds the note in hertz with Pitchy. | [open](https://editor.p5js.org/npuckett/sketches/BkP-lf5bR) |

08 and 09 combine motion and sound. They ask for both with one tap, `enableAllTap()`. In 08 one input
opens the other. In 09 each input has its own control, and often its own person.

A sketch gets the microphone level or speech, not both at once. Speech recognition also
sends the sound to the browser's speech service. 05 to 07 do not load p5.sound: ml5.js and
the speech tool open the microphone themselves, and ml5.js clashes with the p5.sound preload shim.

## Class 5 · Making sound

Seven small touch-only examples in `class-05/making-sound/`, one way of making sound each.
Shown in class before the input to sound examples. Each one loads its recording from the
examples site, so there is no file to upload.

| Example | What it shows | Library |
| --- | --- | --- |
| [01-play-a-recording](class-05/making-sound/01-play-a-recording/) | load a recording, tap to play it | p5.sound `loadSound()`, `play()` |
| [02-bend-a-recording](class-05/making-sound/02-bend-a-recording/) | a loop: finger x is the speed, y the volume | p5.sound `loop()`, `rate()`, `amp()` |
| [03-echo-a-recording](class-05/making-sound/03-echo-a-recording/) | the bell through an echo | p5.sound `p5.Delay` |
| [04-make-a-tone](class-05/making-sound/04-make-a-tone/) | hold for a tone, x is the pitch | p5.sound `p5.Oscillator` |
| [05-start-a-loop](class-05/making-sound/05-start-a-loop/) | eight notes on Tone's clock, drag for tempo | Tone.js `Synth`, `Loop`, Transport |
| [06-play-an-instrument](class-05/making-sound/06-play-an-instrument/) | tap a key of a sampled marimba | smplr `Soundfont` |
| [07-say-the-time](class-05/making-sound/07-say-the-time/) | the phone says the time, x is rate, y is pitch; tap the bar for the next voice | `speechSynthesis` |

## Class 5 · Input to sound

Six questions. Each has a touch, a motion and a sound version in its own folder,
`class-05/input-to-sound/<NN-name>-touch/`, `-motion/` and `-sound/`. The sound part of the code
is the same in all three. Only the input part at the bottom of `sketch.js` changes. Open the three
on three phones and compare. The four recordings in 01 and 02 load from their own sites by web
address. `class-05/input-to-sound/sounds/` holds backup copies.

| Example | Question → sound | Sound library | Touch | Motion | Sound |
| --- | --- | --- | --- | --- | --- |
| 01-choice-to-recording | which one? → one of four recordings | p5.sound `loadSound()` by web address | [four zones](class-05/input-to-sound/01-choice-to-recording-touch/) | [tip toward a corner](class-05/input-to-sound/01-choice-to-recording-motion/) | [low or high (FFT): two of four](class-05/input-to-sound/01-choice-to-recording-sound/) |
| 02-amount-to-speed | how much? → loop speed | p5.sound `rate()` | [two-finger spread](class-05/input-to-sound/02-amount-to-speed-touch/) | [`rotationX`](class-05/input-to-sound/02-amount-to-speed-motion/) | [level](class-05/input-to-sound/02-amount-to-speed-sound/) |
| 03-count-to-voices | how many? → oscillator voices | p5.sound `p5.Oscillator` | [fingers on the glass](class-05/input-to-sound/03-count-to-voices-touch/) | [shakes in the last 4 s](class-05/input-to-sound/03-count-to-voices-motion/) | [claps in the last 4 s](class-05/input-to-sound/03-count-to-voices-sound/) |
| 04-gap-to-tempo | when? → tempo | Tone.js `Loop` on the Transport | [tap tempo](class-05/input-to-sound/04-gap-to-tempo-touch/) | [time between shakes](class-05/input-to-sound/04-gap-to-tempo-motion/) | [time between claps (Tone.UserMedia)](class-05/input-to-sound/04-gap-to-tempo-sound/) |
| 05-dial-to-note | which note? → marimba note | smplr `Soundfont` | [two-finger angle](class-05/input-to-sound/05-dial-to-note-touch/) | [`rotationZ`](class-05/input-to-sound/05-dial-to-note-motion/) | [hummed note (Pitchy)](class-05/input-to-sound/05-dial-to-note-sound/) |
| 06-hold-to-speech | how long? → spoken duration and rate | `speechSynthesis` | [hold and release](class-05/input-to-sound/06-hold-to-speech-touch/) | [held upright](class-05/input-to-sound/06-hold-to-speech-motion/) | [a sound or a silence](class-05/input-to-sound/06-hold-to-speech-sound/) |

The sound versions open the microphone with echo cancellation off, so on a speaker the phone
hears itself. Use headphones. One sound system per sketch: 04 loads Tone.js and not p5.sound.

## Class 5 · GIF and sound, for next time

Four small examples in `class-05/gif-and-sound/`. One input drives a GIF (from the Class 3
GIF library) and a p5.sound sound at once. The microphone is left out: a phone that plays
and listens hears itself.

| Example | Input | GIF | Sound |
| --- | --- | --- | --- |
| [01-tap-to-step](class-05/gif-and-sound/01-tap-to-step/) | tap | one frame forward | one oscillator note, climbing with the frame |
| [02-tilt-to-speed](class-05/gif-and-sound/02-tilt-to-speed/) | tilt (`rotationX`) | `delay()` | the tick loop's `rate()` |
| [03-shake-to-play](class-05/gif-and-sound/03-shake-to-play/) | shake (`deviceShaken()`) | `play()` while it rings | the clock ring, for `playSeconds` |
| [04-drag-to-pitch](class-05/gif-and-sound/04-drag-to-pitch/) | finger x | `setFrame()` | oscillator pitch from the frame |

## Class 10 · Cameras are sensors

Nine examples in `class-10/camera/`. 01 to 08 are phone-first copies of examples from
[browserCV](https://npuckett.github.io/browserCV-2026/), which is the full set for laptop and phone.
08 shows every marker in view and measures every pair (distance and angle), with no controls.
09 is new: Marker on a Screen, a page of numbers that opens one marker full screen, to compare a
screen marker with the paper one. Every camera example shows a red dot and "Camera on" while the
camera runs, and records nothing.
p5.js 2.2.3 and p5-phone 1.15.4. Each folder carries its own helper files, so it can go into the
web editor as it is.

| Example | What it notices | Camera | Library |
| --- | --- | --- | --- |
| [01-color-tracking](class-10/camera/01-color-tracking/) | one colour you tap | rear | none |
| [02-brightness-tracking](class-10/camera/02-brightness-tracking/) | the brightest spot | rear | none |
| [03-motion-detection](class-10/camera/03-motion-detection/) | what moved since the last frame | front | none |
| [04-hand-pose](class-10/camera/04-hand-pose/) | hands, 21 points each | front | ml5 1.4.0 |
| [05-face-mesh](class-10/camera/05-face-mesh/) | a face, 468 points | front | ml5 1.4.0 |
| [06-body-pose](class-10/camera/06-body-pose/) | a body, 33 points | front | ml5 1.4.0 |
| [07-gesture-recognizer](class-10/camera/07-gesture-recognizer/) | seven named gestures and None | front | MediaPipe tasks-vision 1.1.0 |
| [08-aruco-markers](class-10/camera/08-aruco-markers/) | every ArUco marker in view (`markers`: id, centre, turn, size) and every pair (`pairs`: pixels, about cm, angle) | rear | js-aruco2 2.0.0 |
| [09-marker-on-screen](class-10/camera/09-marker-on-screen/) | (no camera) numbers 0 to 36; `marker/?id=N` shows marker N (0 to 249) full screen | none | js-aruco2 2.0.0 |

`class-10/markers/aruco-markers-0-36-letter.pdf` is the printed sheets: markers 0 to 36 in
ARUCO_MIP_36h12, one Letter page each, at 120, 60 and 30 mm (the black square). Print at 100% with
Fit to page off. The course repo builds it with `planning/markers/build-marker-sheets.py`, and 09
draws its markers the same way. 08's `MARKER_MM` turns pixels into an estimate in cm: set it to the
size you printed.

## Class 11 · Looking through

`class-13/the-creature-on-the-wall/`: one printed ArUco marker (ARUCO_MIP_36h12, id 0) on the
wall, and every phone sees the same creature standing on it. No network: the marker is the shared
place. three.js 0.185.1 (import map), three-phone 0.2.0 camera, js-aruco2 2.0.0 pose. Set the printed
size with `MARKER_SIZE_MM` or `?size=` (190 mm needs Tabloid or A3; use 150 on Letter).

This is where three.js comes in, as an option next to p5.js. three-phone has no Share, so a project
that sends data between phones stays in p5.js. The folder keeps its old name, `class-13/`.

## Class 12 · Many phones, one space

Four class-wide examples in `class-11/`, on p5-phone Share. The folder keeps its old name,
`class-11/`, but the examples are taught in Class 12 (Classes 12 and 13 swapped on 2026-10-26). The room
behind the Class Lamp in Class 13 is Share too. Each has a `projector/` page (the laptop at the front, desktop Chrome) and a `phone/`
page, joined by the QR code the projector shows. Share keeps the last thing written, so each phone
keeps its own value in `me` and the projector adds up `guests`. The projector is the only page
that writes `shared`.

The server address lives in one file, `class-11/class-server.js`. Put the deployed worker's
`https://...workers.dev` address there, or add `?shareHost=` to the projector's address. The QR
code carries it to the phones. These pages load `../../class-server.js`, so they run from this
site, not from the web editor. `tests/share-load/` checks a server with 30 fake phones.

| Example | Phones send (`me`) | The projector shows | Room |
| --- | --- | --- | --- |
| [01-crowd-tilt](class-11/01-crowd-tilt/projector/) | tilt `x`, `y` (-1 to 1) | one ball on the class average; writes `shared.average`, which the Class Lamp in Class 13 reads | `crowd-tilt` |
| [02-chord](class-11/02-chord/projector/) | how high the phone is held | the chord and who plays each note; writes `shared.parts` | `chord` |
| [03-hot-potato](class-11/03-hot-potato/projector/) | a shake throws (`shareEmit('throw')`) | who has it and the clock; writes `shared.round` | `hot-potato` |
| [04-show-of-hands-networked](class-11/04-show-of-hands-networked/projector/) | `vote` Yes or No | the tally, but not where people are | `show-of-hands` |

`class-11/05-common-signal-starter/` is the starter for the Common Signal activity: one page, the same on
both phones of a pair. Same pair name, same room (`app: 'common-signal'`). It sends one value and
shows yours and your partner's. Change the value in `readMyValue()`.

## Class 13 · Talking to things

`class-12/bluetooth/`: Level 1, the basics. Five pairs, each a phone page (`index.html`, `ble-kit.js`,
`sketch.js`) and the Uno R4 WiFi sketch it talks to (`arduino/<Name>/<Name>.ino`, P5PhoneBLE 0.1.1 or
later). One value each, declared with the same name, type and order on both sides:

| Folder | Direction | Value | Board |
|---|---|---|---|
| `01-led-on-off` | phone to board | `led`, bool | LED + 220 ohm on D9 |
| `02-led-brightness` | phone to board | `brightness`, uint8 | LED + 220 ohm on D9 (PWM) |
| `03-servo` | phone to board | `angle`, uint8 (0 to 180) | servo signal on D10, 5V, GND |
| `04-button` | board to phone | `button`, bool (notify) | button from D2 to GND, `INPUT_PULLUP` |
| `05-light-sensor` | board to phone | `light`, int32 (notify, read) | LDR from 5V to A0, 10k from A0 to GND |

`ble-kit.js` is the same in all five: the Connect button, the status line, the screen wake lock and
the laptop QR code. The output pages send one write at a time, only when the value changed, at most
20 a second (p5-phone's `bleWrite` has no queue). `ServoAngle` uses the Servo library that ships with
the Arduino IDE; with arduino-cli add `--libraries ~/Library/Arduino15/libraries`. Each board sketch
has a `BOARD_NAME` line (`p5phone-yourname`) to change, so a student can find their own board.

`class-12/the-class-lamp/`: Level 2, the hub. `hub/` is a laptop page (Chrome) that joins the
Crowd Tilt room, reads `shared.average`, and writes three one-byte values (hue,
brightness, pixel count) over Web Bluetooth. In Class 13 a ready-made Crowd Tilt room runs on the class server and
students scan, tilt and watch the lamp. How the room works (Share) was taught in Class 12.
`arduino/ClassLamp/` is the Uno R4 WiFi sketch: P5PhoneBLE plus an Adafruit NeoPixel strip on D6,
with the R4's LED matrix as a stand-in. It needs P5PhoneBLE 0.1.1 or later (0.1.0 does not compile
on the R4).

## Class 14 · Traces and residue

`class-14/memory/`: four earlier examples, each with one thing remembered in `localStorage` on this
phone only. Each shows exactly what it keeps, as text, and has a forget bar (`removeItem`). Keys start
with `class14-`, because every page on one address shares one storage space.

| Sketch | From | What it keeps |
| --- | --- | --- |
| Level 2 · [01-where-you-left-off](class-14/memory/01-where-you-left-off/) | Class 3 · 03 One Frame at a Time | one number, the frame (`setItem` / `getItem`, text in and out) |
| Level 2 · [02-how-long-since](class-14/memory/02-how-long-since/) | Class 5 · 07 Say the Time | an object, `{ count, last }`, as JSON text |
| Level 2 · [03-trails-that-stay](class-14/memory/03-trails-that-stay/) | Class 7 · 01 Tilt to Trail | a list of visits, `[{ t, points }]`; the last 8 are kept |
| Level 3 · [04-the-cow-remembers](class-14/memory/04-the-cow-remembers/) | One Cow to Many · 3 Everyone's Cow | `{ name, hue, steps, since, last }`, sent to the room in `me` on startup; every phone shows how long since each cow last walked |

04 uses the class server, room `cow-remembers` (add `?room=` for another). The room keeps nothing:
it knows what the phones that are here remember, and a cow leaves with its phone.

`class-14/the-wall/` (Level 4): a `wall/` page (the laptop shared on the call) and a `phone/` page, Share room
`the-wall` with `keep: '7d'`. Each mark is its own key in `shared` (`{ x, y, t, hue }`), so marks added
at the same moment are not lost; each fades over 24 hours and is deleted after. Both pages pin p5-phone
1.16.1, so the room is kept after everyone leaves and C clears it with `shareClear()`.

## Class 15 · Organizing people

`class-15/conductor/`: a `projector/` page gives every phone a role (`shared.roles`) and sends cues with
`shareEmit('cue', ...)` to everyone or to one role; it builds a session score you can copy. Read aloud
mode (M) shows the cue for a person to say. The `phone/` page shows its role and the cues, buzzes on
Android, and can speak a cue or flash the torch if the participant turns those on.

## Where People Are

`room/`: the room plan, where everyone stands in metres, seen from above. One page writes it (the
tracker) and every other page reads it, in a Share room with `app: 'room-plan'`. The plan is two keys,
`shared.room` (`{ w, d, by }`) and `shared.people` (`{ [id]: { x, y, name, hue, phone } }`), set out in
`plan.js`; the same file is copied into each example folder. `1-room-plan/` has a `projector/` page and a
`phone/` page, both readers (the projector is `quiet: true`). A room holds five phones: each takes a slot
1 to 5 with its own colour and name (`SLOTS` and `freeSlot()` in `plan.js`), and a sixth waits. The phone
keeps a key and its slot in `sessionStorage`, because Share gives a phone a new id each time it joins;
the tracker puts that key on the person's entry. `2-fake-room/` is the first tracker: a person drags each
phone onto the floor (Wizard of Oz). `3-colour-room/` is the first camera tracker: Class 10's colour
tracking for five colours at once (biggest patch of each), mapped to the floor by a homography from four
dragged corners; its `phone/` page is the colour, full screen. It reuses Class 10's `frame.js` and
`camera-on.js`, and keeps its corners and picked colours in `localStorage`.

## Distance by Radio

`distance/`: how far apart people are, measured between small boards they carry, in place of the
Bluetooth signal strength in Class 13's Proximity. One ESP32-C3 SuperMini per person, up to five in a
group (esp32 core 3.3 or later, board **Nologo ESP32C3 Super Mini**, no libraries to install). Each
board has a three-digit `BOARD_NUMBER`, as in Class 13; the examples use 910 to 914. Boards with the
same `GROUP` and `CHANNEL` find each other. Each broadcasts one ESP-NOW message five times a second
(`Message` in each sketch, 36 bytes: its number, a group clock, its network address, and up to four
partners `{ board, rssi, cm }`).

| Folder | Board sketch | What it measures | The page |
|---|---|---|---|
| `0-board-check` | `ESP32Check` | the chip and its revision (FTM needs revision 3 or later), and the traffic on channels 1 to 11 | laptop, Web Serial: a bar for each channel, the quietest of 1, 6 and 11 |
| `1-signal-strength` | `SignalStrength` | the signal strength (RSSI) of each partner's ESP-NOW messages, smoothed | phone, Web Bluetooth |
| `2-time-of-flight` | `TimeOfFlight` | Wi-Fi round trip time (FTM, 802.11mc) to each partner. Each board runs a hidden network to be timed, and the boards take turns timing each other on a shared clock | phone, Web Bluetooth |
| `3-to-the-laptop` | `Gateway` | nothing: a board on the laptop's USB prints every message it hears as a line of JSON | `laptop/`: Web Serial and Share; `phone/`: reads Share, no Bluetooth |

Examples 1 and 2 use the core's own BLE library, with the Class 13 UUIDs (service
`19b10000-e8f2-537e-4f6c-d104768a1` + board number) and one more characteristic, `19b10005-...`
(`partners`, notify): 5 bytes a partner, `uint16` board, `int8` rssi, `uint16` cm (`0xFFFF` is none),
little-endian. For example 3, set `TELL_MY_PHONE = false` on the boards. The laptop page writes
`shared.pairs` (`{ '910-911': { a, b, group, cm, rssi } }`) in the Share room `distance`, keeps every
reading for a CSV, and has a **set 1 m** button for each pair: time of flight reads a fixed amount too
far for each pair, often 20 m or more, and the button takes it off (kept in `localStorage`).
`TimeOfFlight` has the same correction as `OFFSET_CM` and `PARTNER_OFFSETS`. Rebuild the zips with
`sh distance/make-zips.sh`. Tested on two ESP32-C3 SuperMinis (revision v0.4): every Time of Flight
timing worked, 0.23 to 0.43 s each.

## Web editor copies

`p5-webeditor.config.json` publishes each example to the p5.js web editor with
[p5-webeditor-sync](https://github.com/npuckett/p5-webeditor-sync). Sketch IDs live in
`webeditor/.sync/registry.json`, so later runs update the same sketches.

```bash
./webeditor/stage.sh
npx p5-webeditor-sync@latest sync --batch class-02
npx p5-webeditor-sync@latest sync --batch class-03
npx p5-webeditor-sync@latest sync --batch class-04
npx p5-webeditor-sync@latest sync --batch class-12
```

The `class-12` batch holds the Share sketches (One Number, the Room Inspector, One Cow to Many and
the four class-wide examples). Each class-wide copy carries `class-server.js` itself, and its
projector's QR code points at the phone page on GitHub Pages. The Share Basics went up earlier
as the `class-13` batch, before Share moved to Class 12, and keep those names.

`stage.sh` copies each example's files, images included, and p5-webeditor-sync 1.2.0 and
later upload images intact as web editor assets (`@latest` stops `npx` reusing an older
cached copy). A sync replaces a sketch's whole file list with what it sends, so keep every
image a sketch uses in its example folder: one added only in the web editor is dropped on
the next sync. The four Class 2 sketches have had synced copies of `spaceSuit2.png` since
2026-10-08. Before that the tool sent images as text, so they were edited in place instead.
The Class 3 GIF-control sketches are not on the web editor; their staged folders include
`stitch.gif`, so a Class 3 sync uploads it with them.
