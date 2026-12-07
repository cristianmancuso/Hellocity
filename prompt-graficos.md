# Prompt para generar los gráficos de Hello City

Copiá el bloque en inglés (las IA de imágenes funcionan mejor en inglés). Si la IA no puede hacer todo en una sola imagen, pedile una hoja por sección (A, B, C…), siempre con el mismo estilo.

---

```
Create a professional pixel art game asset sprite sheet for a top-down 2D RPG set in a modern small American town (USA, present day). One single PNG file, transparent background.

STYLE
- Clean, polished 16-bit pixel art, top-down view with a slight 3/4 perspective (we see building fronts and the tops of roofs), like modern cozy indie RPGs.
- Tile size exactly 16x16 pixels. Everything aligned to a 16x16 grid, no spacing between tiles. Characters 16x32 (2 tiles tall).
- Warm, saturated but soft palette (about 48 colors max), consistent light source from the top-left, soft 1-pixel dark outlines (not pure black, use dark tinted colors), subtle dithering and shading, no anti-aliasing, no blur, no gradients, crisp pixels.
- All tiles must be seamless and tile perfectly with their neighbors.

SHEET LAYOUT (label nothing, just place the sprites in this order, row by row)

A. TERRAIN (with full autotile sets: center, 4 edges, 4 outer corners, 4 inner corners)
- Grass (2 variations + grass with small flowers + tall grass)
- Concrete sidewalk with curb edge
- Asphalt road: plain, yellow dashed center line (horizontal and vertical), white crosswalk stripes (horizontal and vertical), intersection, parking lines
- Dirt path, sand
- Park pond water with stone border (animated: 3 frames)
- Parking lot / gas station concrete

B. BUILDINGS (modular pieces to build fronts of any width, 3/4 view)
- Wall types: red brick, beige siding, white wood siding, light blue siding, gray concrete (each: left edge, middle, right edge, bottom with foundation)
- Roof types: dark shingle, red tile, flat gray commercial roof with AC unit (each: top edge, middle, bottom edge with gutter, left and right ends)
- Doors: wooden house door, glass shop double door, school double door (each 1x2 tiles)
- Windows: house window with shutters, shop display window, office window, window with flower box
- Striped awnings (green, red, blue)
- Blank storefront sign boards (wide, 3x1 tiles) so text can be drawn on top
- Chimney, stairs, porch, mailbox, garage door

C. PROPS
- Trees (round deciduous 2x2, pine 1x2, small bush, flower bed), hedge
- Street lamp (1x2), traffic light (1x2), stop sign, street name sign, bus stop with bench and blue sign
- Park bench, picnic table, fountain (2x2), trash can, fire hydrant, newspaper box
- White picket fence (horizontal, vertical, corners), wooden fence
- Orange and white construction road barrier, traffic cone
- Gas station: canopy pieces, fuel pump, price sign
- Car keys (small item lying on the ground)

D. INTERIORS (same style, top-down 3/4)
- Floors: wood planks, white/gray tile, carpet
- Walls: interior wall top and front face (3 colors), wall with door opening
- School: green chalkboard (3 tiles wide), teacher desk, student desks with chairs, bookshelf, globe, clock
- Coffee shop: counter (left, middle, right), espresso machine, cash register, menu board, small round tables, chairs, pastry display
- Supermarket: shelf units filled with products (seen from front), fridge with milk and juice, fruit stand (apples, bananas, oranges), checkout counter with register, shopping cart
- Potted plants, rug, wall picture

E. VEHICLES (top-down, 4 directions each: up, down, left, right; size 16x32 vertical / 32x16 horizontal)
- Green hatchback (player car), red sedan, blue pickup, yellow taxi, white delivery van

F. CHARACTERS (16x32 each, 4 directions: down, up, left, right; 3 frames each: idle, walk 1, walk 2)
- Player: young adult, casual clothes (jeans, blue t-shirt)
- Teacher (woman, purple cardigan), Mayor (older man, black suit), Mechanic (cap, blue overalls), Barista (apron, cap), Cashier (red uniform), Tourist (sun hat, camera), Gas station attendant (woman, orange shirt), 4 diverse townspeople (kids, adults, elderly), a small boy
- Small brown dog (4 directions, 2 frames)

G. ITEMS AND UI ICONS (16x16)
- Milk carton, eggs, apple, banana, orange, cheese, water bottle, juice, bread, carrot, coffee cup, croissant, tire, keys, dollar bill, coin, medal, star, speech bubble, exclamation mark

Make every sprite consistent in scale, outline, palette and lighting so they all fit together in the same game world.
```

---

## Consejos

- Si la IA genera una imagen grande, pedile también: **"Export at native resolution (1 pixel = 1 pixel), do not upscale"**. Si igual la agranda, después la reducimos.
- Cuando tengas el archivo, guardalo en `assets/` y decime. Yo lo corto y lo conecto al juego como hicimos con Kenney.
- Ojo: las IA de imágenes suelen no respetar bien la grilla exacta de 16×16. Si pasa, conviene pedir **una sección por vez** (por ejemplo, solo los personajes) y avisarle el tamaño exacto de cada pieza.
