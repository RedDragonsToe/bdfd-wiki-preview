# $canvasCircle
Draws a circle on a canvas. `X` and `Y` specify its center. BDScript 2 only.

## Syntax
```
$canvasCircle[Canvas ID;X;Y;Radius;Color;(Opacity;Border width)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `X` `(Type: Float || Flag: Required)`: The center's distance in pixels from the left.
- `Y` `(Type: Float || Flag: Required)`: The center's distance in pixels from the top.
- `Radius` `(Type: Float || Flag: Required)`: The circle's radius in pixels.
- `Color` `(Type: Color || Flag: Required)`: The circle's color.
- `Opacity` `(Type: Float || Flag: Vacantable)`: From `0` to `100`; defaults to `100`.
- `Border width` `(Type: Float || Flag: Vacantable)`: Draws only an outline of this width when provided.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasCircle[review_canvas;200;150;60;#5865F2]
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
  - url: ../assets/canvas-previews/canvasCircle.png
```

~~~admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
~~~
