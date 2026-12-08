# Firefly Roofs

A small jumping game across the rooftops, in two levels. Catch fireflies for your lantern and get home while it still holds enough of them.

- **Arrows** or **A / D**: run
- **Up**, **W** or **Space**: jump
- Jump again in the air: it works, but it spends one firefly
- Moths let a firefly out when they bump into you. A firefly you lose flies back to where it was.

## Try it

Open this project as your own copy, then press Play in the Game panel and click the game.

## How it is made

Everything is in `game/`, as plain text. There are no images.

- `scenes/dusk.json` and `scenes/night.json` are the levels, drawn as rows of characters. `r` is a roof, `f` a firefly, `m` a moth and `P` is you.
- `scripts/firefly.js` is the idea of the game: one number, how many fireflies you carry, is both your score and your spare jumps.
- `scripts/window.js` is the way home. `need` in the scene says how many fireflies open it.

## Things to ask for

- "Add a third level at dawn, with gaps that need two air jumps."
- "Make the lantern light up the roofs around me."
- "Let the wind push me while I am in the air."
