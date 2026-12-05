# Swiftent Calendar
*A December advent calendar for learning SwiftUI on iPhone*

Start on December 1 with a single word. By December 24 you’ll design a small reading experience that remembers where someone left off. Each door stands alone. Pick one SwiftUI app to host your experiments and make a folder such as `Day01/` when you open that door.

Aim for 20–30 minutes. On a busy day, sketch two arrangements on paper and put the more promising one in an Xcode preview with real text. Come back to the interaction when you have time. The folded hints are search terms for when you get stuck. A good question to ask an AI after your first attempt is “What would break if the reader doubled their text size?” Save one screenshot and a sentence about a decision you want to remember.

## December 1–6 · Make a static screen speak

### 01 · An Italian word worth keeping
A friend sends you *la soglia* (“the threshold”). Make a word-of-the-day screen with that phrase, its meaning and the example *Ci vediamo sulla soglia.* Decide what someone should read first and what deserves a second glance. Try it in monochrome. Can you still tell the word, translation and example apart?

<details><summary>Peek at a hint</summary>

Explore semantic text styles and leading alignment. [Apple HIG · Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
</details>

### 02 · The glance at kilometre four
You’re four kilometres into an easy run. The watch is at home and you have one second to glance at your phone. Compose a readout using 4.02 km, 24:12 elapsed and 6:01 min/km. Choose the figure an easy runner needs most. Hold the preview at arm’s length and see which number you can read.

<details><summary>Peek at a hint</summary>

Try stacks and monospaced digits. [Two possible hierarchies](assets/glance.svg)
</details>

### 03 · A single worth picking up
Design a sleeve and caption for the fictional single *Last Tram* by Mira Vale, duration 3:48. Use the [original tram print](assets/last-tram.svg) as artwork or draw your own. At thumbnail size, what gives the single its identity? At full size, can someone distinguish artist from title?

<details><summary>Peek at a hint</summary>

Explore an image asset’s aspect ratio and what happens when its frame changes.
</details>

### 04 · Which platform?
Make a departure slip for the 08:42 train from Bologna Centrale to Firenze Santa Maria Novella, platform 7. Imagine opening it while standing beneath the station clock. Give the platform a clear home, then enlarge the system text until the destination wraps. Keep every piece of information readable.

<details><summary>Peek at a hint</summary>

Look up Dynamic Type and multiline text. Examine which items really need to sit side by side.
</details>

### 05 · Flour on your hands
Lay out the ingredients for two portions of fresh pasta using 200 g flour, 2 eggs and a pinch of salt. A cook glances away after every line. Which alignment makes it easy to find the next amount? Swap “flour” for “finely milled durum wheat semolina” and see if the amounts still belong to the right ingredients.

<details><summary>Peek at a hint</summary>

Compare a stack of rows with a Grid. Look at a printed recipe’s treatment of units.
</details>

### 06 · Three futures on a shelf
Make a shelf for three fictional novellas using the [book list](assets/books.json). Give each one a family resemblance and one distinguishing feature. A reader should be able to pick out the longest title on a narrow phone. Try the [moon print](assets/tidal-moon.svg) as a cover detail.

<details><summary>Peek at a hint</summary>

Explore ForEach and ScrollView. Long titles make good layout test data.
</details>

## December 7–12 · Give one control a job

### 07 · The espresso test
A learner is at a café and wants to recall how to order before seeing the answer. Show “A coffee, please”, let them reveal *Un caffè, per favore*, then hide it for another try. Look at the first screen through a learner’s eyes. Does anything give the answer away?

<details><summary>Peek at a hint</summary>

Explore Button and @State. Give the control a useful label in both states.
</details>

### 08 · A lap in the rain
Someone running short laps wants to mark each one with a thumb. Start at zero, count one lap per tap and let them undo a mistaken tap. Decide how much space to give the common action versus the recovery action. Try undoing twice after recording one lap.

<details><summary>Peek at a hint</summary>

Explore prominent button styles and disabled states. Check thumb reach on a phone.
</details>

### 09 · The listening booth
A record shop offers three sample tracks entitled *Last Tram*, *Blue Hour* and *Side Door*. Design the choice of which track to audition. The exercise ends when tapping one row moves a single “selected” cue to it. Cover the colour in your screenshot and check whether you can still identify the choice.

<details><summary>Peek at a hint</summary>

Consider Picker or selectable rows. [Apple HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
</details>

### 10 · The overnight bag
Make a packing card for one night away with a charger, toothbrush, ticket and spare shirt. Let a traveller check things off in any order. Give the last checkmark a satisfying consequence. Unpack one item and verify the card makes sense again.

<details><summary>Peek at a hint</summary>

Explore Toggle and a count derived from the checked items.
</details>

### 11 · Dinner for one more
Tonight’s risotto takes 80 g rice and 250 ml stock per person. Let a cook adjust between one and four diners while keeping the bowl of ingredients in sight. Someone just rang the doorbell. Can you go from two diners to three and read the new quantities in one glance?

<details><summary>Peek at a hint</summary>

Explore Stepper. Decide where the one piece of editable state belongs.
</details>

### 12 · One chapter before bed
A reader has reached page 78 of a 240-page space opera. Give them a way to adjust their bookmark and see how far they’ve travelled. Design both endpoints. At the final page, what small change would make finishing the book feel different from stopping for the night?

<details><summary>Peek at a hint</summary>

Look at Slider with discrete steps and ProgressView. A book has a first page.
</details>

## December 13–18 · Connect views and handle awkward states

### 13 · The phrase you need right now
You’re in a noisy station trying to find “Which platform?” among the entries in the [phrasebook](assets/phrases.json). Design a tiny searchable phrase list that accepts English or Italian. Try “platform”, “binario” and “umbrella”. In the last case, make it obvious how to get the phrases back.

<details><summary>Peek at a hint</summary>

Explore searchable and ContentUnavailableView. Try the interface with the keyboard visible.
</details>

### 14 · Two runs with the same distance
Yesterday’s canal loop and Sunday’s hill loop were both 5 km, in 29 and 34 minutes respectively. Make a run history where a runner can recognise an outing, open it for a terrain note, then return. Decide which detail earns a place in the row when the distances look identical.

<details><summary>Peek at a hint</summary>

Explore NavigationStack and NavigationLink. Give each outing its own identity.
</details>

### 15 · Side B
Set up a three-track listening queue. A friend wants the closing track to play second. Let them change the order and make the new sequence easy to verify. What visual cue tells someone the ordering can change before they try it?

<details><summary>Peek at a hint</summary>

Look up List editing, EditButton and onMove. Try moving the same track twice.
</details>

### 16 · A free afternoon in Torino
Give a traveller three stops and somewhere to jot a private note about each. Open one stop, draft “Use the courtyard entrance”, then offer Save and Cancel. Reopen it after each choice. The difference between a draft and a kept note should be clear even in this small, in-memory prototype.

<details><summary>Peek at a hint</summary>

Explore sheet(item:) and the lifetime of local state. [One sketch of the two outcomes](assets/note-flow.svg)
</details>

### 17 · Where was I in the recipe?
A cook is interrupted halfway through making toast with mushrooms. Give them three steps — toast the bread, sauté the mushrooms, assemble — with one step in focus. Let them look back and return. Work out what the forward control should do on the last step and what the cook sees afterwards.

<details><summary>Peek at a hint</summary>

Explore an enum for screen state. Think about where the step count belongs.
</details>

### 18 · A shelf with nothing on it
Use the [three books](assets/books.json) to design a library with “All” and “Saved” views. Begin with an empty saved shelf. Let someone discover a book, save it and find it on that shelf. Remove the last saved book and decide what the now-empty screen invites the reader to do.

<details><summary>Peek at a hint</summary>

Explore a segmented Picker and a shared collection of saved IDs. Sketch both the populated and empty views.
</details>

## December 19–24 · Make a small experience hold together

### 19 · Listen to the flashcard
Design a two-card Italian practice session someone can use with VoiceOver. Start with an English cue from the phrasebook, reveal the Italian, then advance to the next cue. Run through it with the screen turned away. Can the learner hear what changed, discover the next action and finish without hearing a translation early?

<details><summary>Peek at a hint</summary>

Explore accessibility labels, reading order and AccessibilityFocusState. Try the actual VoiceOver interaction.
</details>

### 20 · Read the splits
A runner logged four consecutive kilometres in 6:12, 6:03, 5:58 and 6:08. Help them answer “When was I fastest, and by how much did I slow down afterwards?” Give them a visual overview and a way to inspect one split precisely. The numbers should still tell the story at a large text size.

<details><summary>Peek at a hint</summary>

Explore Swift Charts or aligned bars built from shapes. Sketch what a longer bar means before drawing one.
</details>

### 21 · From the mini-player
Someone browsing an album sees *Last Tram* in a compact player. Let them open the full player, pause the song and return. The compact player should immediately agree about the title and playback state. Use a simulated play state. Try the transition with Reduce Motion enabled and see what still signals continuity.

<details><summary>Peek at a hint</summary>

Explore Binding and accessibilityReduceMotion. [Apple HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
</details>

### 22 · The connection just changed
A traveller arrives at 10:10 and leaves at 10:24 from platform 4. Let a preview control simulate a revised departure at 10:18 from platform 9. Decide which old details help someone understand the change and which could send them to the wrong platform. Read the revised screen aloud. Is the next action unambiguous?

<details><summary>Peek at a hint</summary>

Explore two preview states and ViewThatFits. Try fitting both the change notice and the destination at a large text size.
</details>

### 23 · Keep the step in sight
A cook following a one-step dressing recipe — “Whisk until glossy” — keeps losing their place to check amounts. Give them quick access to 3 tbsp olive oil, 1 tbsp lemon juice and a pinch of salt while preserving the current step. Decide how the ingredient view should behave when large text takes up most of the phone.

<details><summary>Peek at a hint</summary>

Explore presentationDetents and scrolling. Compare a partly open sheet with an inline disclosure on paper first.
</details>

### 24 · Return to orbit
Make a little front door for a sci-fi reader returning to *Tidal Moon* after a week away. Show where they left off, let them open a short passage, then mark the next section as their place. Two excerpts are in the [book list](assets/books.json). Decide what single detail on the home screen would tempt you back into the story.

Close and relaunch your prototype. Can you recognise what you were reading and resume at the second excerpt in one tap? That round trip is the whole final door. Put its screenshot beside December 1 and pick one design decision you can now explain.

<details><summary>Peek at a hint</summary>

Explore AppStorage for a small bookmark and reuse a navigation pattern you enjoyed earlier.
</details>

## Using the assets

The JSON files double as sample copy. Paste a few values directly into a preview or use the files as fixtures. The two square prints can go in Xcode image sets. The two wide sketches are optional paper-design references. All four were drawn for this calendar. The [MIT license](LICENSE) covers the prompts and bundled assets.

## Screenshot gallery

From this folder, run `npm ci` once, then `npm run dev` and open the local address Eleventy prints. Save a screenshot as `screenshots/01.png` for December 1, `screenshots/02.png` for December 2, and so on through 24. Open today’s or an earlier brief and its folded hint from the numbered lesson strip. Each screenshot checks off its day and appears in the grid and on the existing lesson page, such as `day-01/`. Titles come from the numbered briefs above. Keep one image per day. PNG, JPEG and WebP work. If you delete a screenshot, restart the preview to clear its checkmark and image. You can keep your Swift files in separate day folders.

Run `npm run build` for static HTML, CSS and images in `_site/`. On Vercel, select the folder containing this package.json as the project root, use the build command `npm run build`, and set the output directory to `_site`. For GitHub Pages, build with `npm ci && npm run build` in your Pages workflow and upload `_site/` as the Pages artifact. Commit each new screenshot to trigger your configured host’s next build.
