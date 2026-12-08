// Flies up and down, and lets one firefly out of the lantern when it bumps into you.
let homeY = 0;
let againAt = 0;

function create(ctx) {
  homeY = ctx.self.y;
}

function update(ctx) {
  ctx.self.y = homeY + Math.sin(ctx.time * ctx.props.speed) * ctx.props.reach;
}

function onCollide(ctx, other) {
  if (other.tag !== "player" || ctx.time < againAt || ctx.shared.flies === 0) return;
  againAt = ctx.time + 1.5;
  ctx.shared.flies -= 1;
  ctx.shared.spent += 1;
  ctx.camera.shake(120, 0.006);
  ctx.emit("moth", ctx.shared.flies);
}
