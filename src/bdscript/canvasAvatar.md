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

The preview is drawn in your browser from this example. It is illustrative and does not execute BDScript; the selected user's avatar is represented by a generic silhouette.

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
  - url: ../assets/canvas-previews/canvasAvatar.png
```

~~~admonish question title="What is this?"
How [`$authorID`](./authorID.md) and [`$canvasCreate[]`](./canvasCreate.md) work?
~~~
