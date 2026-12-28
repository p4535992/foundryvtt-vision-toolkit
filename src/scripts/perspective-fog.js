// The displayed exploration is independent of the GM's live FogManager and its save queue.
export async function loadPerspectiveFog(scene, level, users, signal) {
  if (!scene.tokenVision) return { attach() {}, destroy() {}, explored: () => true };
  const { width, height } = canvas.fog.textureConfiguration;
  const map = document.createElement("canvas");
  map.width = width;
  map.height = height;
  const ctx = map.getContext("2d", { alpha: false, willReadFrequently: true });
  ctx.globalCompositeOperation = "lighten";
  if (canvas.fog.fogExploration) {
    // Combine player masks only. The GM's shared baseline can include extra areas.
    const sources = canvas.fog.sharedExploration ? game.users.filter((user) => !user.isGM) : users;
    for (const user of sources) {
      signal.throwIfAborted();
      const doc = await CONFIG.FogExploration.documentClass.load({ scene, user });
      signal.throwIfAborted();
      if (!doc?.explored || doc.level !== level.id || user.isGM) continue;
      const image = new Image();
      image.src = doc.explored;
      await image.decode();
      signal.throwIfAborted();
      ctx.drawImage(image, 0, 0, width, height);
    }
  }

  let sprite, original, renderable;
  const texture = PIXI.Texture.from(map);
  return {
    attach() {
      // Foundry can rebuild the exploration container on a shared-fog refresh.
      const current = canvas.fog.sprite;
      if (!current.parent || (current === original && sprite?.parent === current.parent)) return;
      if (current !== original) {
        original = current;
        renderable = current.renderable;
      }
      if (!sprite || sprite.destroyed) sprite = canvas.fog._createExplorationObject(texture);
      sprite.position.copyFrom(original.position);
      original.parent.addChildAt(sprite, original.parent.getChildIndex(original) + 1);
      original.renderable = false;
    },
    explored(point) {
      if (!sprite) return false;
      const x = Math.floor(((point.x - sprite.x) * width) / sprite.width);
      const y = Math.floor(((point.y - sprite.y) * height) / sprite.height);
      if (x < 0 || y < 0 || x >= width || y >= height) return false;
      return ctx.getImageData(x - 1, y - 1, 3, 3).data.some((v, i) => i % 4 === 0 && v > 0);
    },
    destroy() {
      if (original && !original.destroyed) original.renderable = renderable;
      if (sprite && !sprite.destroyed) {
        sprite.parent?.removeChild(sprite);
        sprite.destroy();
      }
      texture.destroy(true);
      map.width = map.height = 0;
    },
  };
}
