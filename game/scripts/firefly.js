// Drifts in place until it is caught. A spent one comes back after a while, so no one gets stuck.
const HOME_AFTER = 2.5;
let caught = false;
let backAt = 0;
let homeX = 0;
let homeY = 0;

function create(ctx) {
  homeX = ctx.self.x;
  homeY = ctx.self.y;
}

function update(ctx) {
  if (caught) {
    if (!backAt && ctx.shared.spent > 0) {
      ctx.shared.spent -= 1;
      backAt = ctx.time + HOME_AFTER;
    }
    if (backAt && ctx.time >= backAt) {
      caught = false;
      backAt = 0;
      ctx.self.setVisible(true);
    }
    return;
  }
  ctx.self.x = homeX + Math.sin(ctx.time * 1.3 + homeX) * 6;
  ctx.self.y = homeY + Math.sin(ctx.time * 2.1 + homeX) * 5;
}

function onCollide(ctx, other) {
  if (caught || other.tag !== "player") return;
  caught = true;
  ctx.self.setVisible(false);
  ctx.shared.flies += 1;
  ctx.emit("caught", ctx.shared.flies);
}
