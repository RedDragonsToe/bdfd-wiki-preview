# $canvasEmoji
Draws a custom server emoji on a canvas. Standard emojis are not supported. BDScript 2 only.

## Syntax
```
$canvasEmoji[Canvas ID;Emoji;X;Y;Size]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `Emoji` `(Type: Emoji || Flag: Required)`: The custom emoji to draw.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top.
- `Size` `(Type: Float || Flag: Required)`: The emoji's width and height in pixels.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasEmoji[review_canvas;$message;24;24;64]
$canvasAttach[review_canvas;review.png]
```

The preview is drawn in your browser from this example. It is illustrative and does not execute BDScript; the dynamic emoji is represented by a generic symbol.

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
  - url: ../assets/canvas-previews/canvasEmoji.png
```

~~~admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
~~~
