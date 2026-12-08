// Runs and jumps. A jump in the air spends one firefly from the lantern.
const RUN = 200;
const JUMP = 430;
const AIR_JUMP = 410;
let lastGround = -1;

function create(ctx) {
  ctx.shared.flies = 0; // how many are in the lantern
  ctx.shared.spent = 0; // how many should fly home
}

function update(ctx) {
  const me = ctx.self;
  const left = ctx.input.isDown("LEFT") || ctx.input.isDown("A");
  const right = ctx.input.isDown("RIGHT") || ctx.input.isDown("D");
  me.vx = (right ? RUN : 0) - (left ? RUN : 0);

  if (me.onGround) lastGround = ctx.time;
  const jump = ["UP", "SPACE", "W"].some((key) => ctx.input.justPressed(key));
  if (jump && ctx.time - lastGround < 0.1) {
    // A moment of grace after stepping off an edge.
    me.vy = -JUMP;
    lastGround = -1;
  } else if (jump && ctx.shared.flies > 0) {
    me.vy = -AIR_JUMP;
    ctx.shared.flies -= 1;
    ctx.shared.spent += 1;
    ctx.emit("air jump", ctx.shared.flies);
  }

  if (me.y > ctx.world.height + 40) ctx.die("fell between the roofs");
}
