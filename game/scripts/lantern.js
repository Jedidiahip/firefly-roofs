// The lantern in the player's hand: brighter with every firefly.
const GLOW = ["#5b5570", "#8f7f5c", "#b89b5e", "#dcb963", "#f4d46c", "#fff0a8"];

function update(ctx) {
  const player = ctx.find("player");
  if (!player) return;
  if (player.vx !== 0) ctx.state.side = player.vx > 0 ? 1 : -1;
  ctx.self.x = player.x + 14 * (ctx.state.side ?? 1);
  ctx.self.y = player.y + 4;
  ctx.self.setColor(GLOW[Math.min(ctx.shared.flies ?? 0, GLOW.length - 1)]);
}
