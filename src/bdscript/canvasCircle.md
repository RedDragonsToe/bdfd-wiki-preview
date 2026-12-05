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

```discord yaml
- user_id: 688932681777414164
  username: Kurito
  color: "#E67E22"
  content: |
    !example
- username: BDFD Support
  user_id: 1538488635303792711
  color: "#378afa"
  bot: true
  verified: true
  content: "&nbsp;"
```

~~~admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
~~~
