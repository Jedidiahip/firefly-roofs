// The way home: it lights up, and opens, while the lantern holds enough fireflies.
let done = false;

function open(ctx) {
  return ctx.shared.flies >= ctx.props.need;
}

function update(ctx) {
  ctx.self.setColor(open(ctx) ? "#ffcf6b" : "#3a3550");
}

function onCollide(ctx, other) {
  if (done || other.tag !== "player" || !open(ctx)) return;
  done = true;
  ctx.emit("home", ctx.shared.flies);
  if (ctx.props.next) ctx.goto(ctx.props.next);
  else ctx.win("home with " + ctx.shared.flies + " fireflies");
}
