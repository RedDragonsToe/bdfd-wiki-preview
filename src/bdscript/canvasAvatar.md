# $canvasAvatar
Draws a user's avatar on a canvas. BDScript 2 only.

## Syntax
```
$canvasAvatar[Canvas ID;User ID;X;Y;Size;(Shape)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `User ID` `(Type: Snowflake || Flag: Required)`: The user whose avatar to draw.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top.
- `Size` `(Type: Float || Flag: Required)`: The avatar's width and height in pixels.
- `Shape` `(Type: Enum || Flag: Vacantable)`: `circle`, `rounded`, or `square`; defaults to `circle`.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasAvatar[review_canvas;$authorID;20;20;64;circle]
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
How [`$authorID`](./authorID.md) and [`$canvasCreate[]`](./canvasCreate.md) work?
~~~
