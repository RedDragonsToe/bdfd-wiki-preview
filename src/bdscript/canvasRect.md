# $canvasRect
Draws a box on a canvas. BDScript 2 only.

## Syntax
```
$canvasRect[Canvas ID;X;Y;Width;Height;Color;(Corner radius;Opacity;Border width)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top.
- `Width` `(Type: Float || Flag: Required)`: The box width in pixels.
- `Height` `(Type: Float || Flag: Required)`: The box height in pixels.
- `Color` `(Type: Color || Flag: Required)`: The box color.
- `Corner radius` `(Type: Float || Flag: Vacantable)`: The corner radius in pixels.
- `Opacity` `(Type: Float || Flag: Vacantable)`: From `0` to `100`; defaults to `100`.
- `Border width` `(Type: Float || Flag: Vacantable)`: Draws only an outline of this width when provided.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasRect[review_canvas;40;40;320;220;#5865F2;24]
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
  - url: ../assets/canvas-previews/canvasRect.png
```

~~~admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
~~~
