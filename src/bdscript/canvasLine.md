# $canvasLine
Draws a line on a canvas. BDScript 2 only.

## Syntax
```
$canvasLine[Canvas ID;X1;Y1;X2;Y2;Color;(Width;Opacity)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `X1` `(Type: Float || Flag: Required)`: The starting point's distance in pixels from the left.
- `Y1` `(Type: Float || Flag: Required)`: The starting point's distance in pixels from the top.
- `X2` `(Type: Float || Flag: Required)`: The ending point's distance in pixels from the left.
- `Y2` `(Type: Float || Flag: Required)`: The ending point's distance in pixels from the top.
- `Color` `(Type: Color || Flag: Required)`: The line color.
- `Width` `(Type: Float || Flag: Vacantable)`: The line width in pixels; defaults to `2`.
- `Opacity` `(Type: Float || Flag: Vacantable)`: From `0` to `100`; defaults to `100`.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasLine[review_canvas;40;260;360;40;#FEE75C;4;100]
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
  - url: ../assets/canvas-previews/canvasLine.png
```

~~~admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
~~~
