# $canvasProgressBar
Draws a bar that is filled to the given percent on a canvas. BDScript 2 only.

## Syntax
```
$canvasProgressBar[Canvas ID;X;Y;Width;Height;Percent;Color;(Background color;Corner radius)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top.
- `Width` `(Type: Float || Flag: Required)`: The bar width in pixels.
- `Height` `(Type: Float || Flag: Required)`: The bar height in pixels.
- `Percent` `(Type: Float || Flag: Required)`: The filled percentage, from `0` to `100`.
- `Color` `(Type: Color || Flag: Required)`: The fill color.
- `Background color` `(Type: Color || Flag: Vacantable)`: Defaults to `#2C2F33`.
- `Corner radius` `(Type: Float || Flag: Vacantable)`: Defaults to rounded ends.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasProgressBar[review_canvas;24;130;352;40;65;#5865F2;#2C2F33;20]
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
  - url: ../assets/canvas-previews/canvasProgressBar.png
```

~~~admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
~~~
