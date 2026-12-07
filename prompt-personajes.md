# Prompt para los personajes animados de Hello City

Copiá el bloque en inglés. Adjuntá también la imagen `assets/ai/hoja2.webp` (o una captura de los personajes) como referencia de estilo, así salen iguales a los que ya están en el juego.

Pedí **un personaje por imagen** (o como mucho 3). Si pedís todos juntos, la IA suele mezclar caras y ropa.

---

```
Create a pixel art CHARACTER WALK CYCLE sprite sheet for a top-down 2D RPG (modern American small town). Match the style of the attached reference image exactly: same proportions (big head, short body, chibi style), same soft dark outlines, same shading and color palette.

FORMAT (very important)
- Transparent background (real alpha, no white, no checkerboard).
- Strict grid: each frame is exactly 48 pixels wide x 64 pixels tall, no spacing, no labels, no text, no shadows on the ground.
- 4 rows x 3 columns = 12 frames per character.
  - Row 1: walking DOWN (facing the camera)
  - Row 2: walking LEFT (side view, facing left)
  - Row 3: walking RIGHT (side view, facing right)
  - Row 4: walking UP (back view, facing away)
  - Column 1: standing still. Column 2: left foot forward. Column 3: right foot forward.
- Feet always on the same baseline at the bottom of each frame, character centered horizontally, same size in every frame.
- The character must look identical in all 12 frames (same face, hair, clothes, colors). Only the legs and arms move.

CHARACTER: [pegá acá UNA descripción de la lista]
```

---

## Descripciones (una por imagen)

| Personaje | Descripción para pegar |
|---|---|
| Vos (Alex) | Young adult man, short brown hair, blue t-shirt, dark blue jeans, brown shoes |
| Ms. Johnson (profesora) | Adult woman teacher, long dark brown hair, purple cardigan over white shirt, dark gray pants |
| Mayor Brown (alcalde) | Older man, gray hair, glasses, black suit, white shirt, red tie |
| Mike (mecánico) | Man mechanic, blue cap, blue overalls, white t-shirt, work boots |
| Sam (barista) | Young man barista, green cap, green apron over white shirt, black pants |
| Kim (cajera) | Young woman cashier, blonde hair in a ponytail, red uniform shirt, dark pants |
| Rosa (estación de servicio) | Woman, black hair in a bun, orange work shirt, dark pants |
| Kate (turista) | Woman tourist, straw sun hat, pink t-shirt, khaki shorts, camera around the neck |
| Lisa (vecina) | Young woman, orange-red hair, light blue t-shirt, black jeans |
| Emma | Teenage girl, blonde hair, orange hoodie, blue jeans |
| Carlos | Young man, dark skin, short black hair, green t-shirt, dark jeans |
| Mr. Lee | Older Asian man, white hair, white shirt, gray pants |
| Jake (nene) | Small boy, brown hair, yellow t-shirt, blue shorts, blue cap |

## Perro Buddy (prompt aparte)

```
Same style and format rules as before, but each frame is 48x48 pixels.
A small brown dog (puppy, floppy ears, red collar).
4 rows x 3 columns: walking down, left, right, up; columns: standing, step 1, step 2.
```

## Cuando los tengas

Guardalos en `assets/personajes/` con el nombre del personaje (por ejemplo `alex.png`, `johnson.png`, `buddy.png`) y avisame. Yo los recorto, los conecto y hago que caminen en las 4 direcciones. Si alguno sale con el fondo blanco o desalineado, lo arreglo yo.
