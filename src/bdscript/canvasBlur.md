# $canvasBlur
Blurs everything drawn on a canvas so far. A canvas can be blurred at most twice. BDScript 2 only.

## Syntax
```
$canvasBlur[Canvas ID;(Amount)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to blur.
- `Amount` `(Type: Integer || Flag: Vacantable)`: A value from `1` to `50`; defaults to `10`.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasRect[review_canvas;40;40;320;220;#5865F2;24]
$canvasBlur[review_canvas;10]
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
How [`$canvasCreate[]`](./canvasCreate.md), [`$canvasRect[]`](./canvasRect.md), and [`$canvasAttach[]`](./canvasAttach.md) work?
~~~
