// Stays at the top of the view and says how many fireflies the window needs.
function update(ctx) {
  const view = ctx.scene.cameras.main;
  ctx.self.x = view.scrollX + view.width / 2;
  const flies = ctx.shared.flies ?? 0;
  ctx.self.setText(flies >= ctx.props.need ? `${flies} fireflies: the window is open` : `${flies} of ${ctx.props.need} fireflies`);
}
