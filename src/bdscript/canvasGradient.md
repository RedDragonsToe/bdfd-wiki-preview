# $canvasGradient
Draws a box that fades from one color to another on a canvas. BDScript 2 only.

## Syntax
```
$canvasGradient[Canvas ID;X;Y;Width;Height;From color;To color;(Direction;Corner radius)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top.
- `Width` `(Type: Float || Flag: Required)`: The box width in pixels.
- `Height` `(Type: Float || Flag: Required)`: The box height in pixels.
- `From color` `(Type: Color || Flag: Required)`: The gradient's starting color.
- `To color` `(Type: Color || Flag: Required)`: The gradient's ending color.
- `Direction` `(Type: Enum || Flag: Vacantable)`: `horizontal`, `vertical`, or `diagonal`; defaults to `horizontal`.
- `Corner radius` `(Type: Float || Flag: Vacantable)`: The box's corner radius in pixels.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasGradient[review_canvas;20;20;360;260;#5865F2;#EB459E;diagonal;16]
$canvasAttach[review_canvas;review.png]
```

The preview is drawn in your browser from this example. It is illustrative and does not execute BDScript.

```discord yaml
- user_id: 803569638084313098
  username: RainbowKey
  color: "#E67E22"
  content: |
    !example
- username: BDFD Support
  user_id: 1009018156494368798
  color: "#378afa"
  bot: true
  verified: true
  content: "&nbsp;"
  attachments:
  - url: ../assets/canvas-previews/canvasGradient.png
```

~~~admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
~~~
