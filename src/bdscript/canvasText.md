# $canvasText
Draws one line of text on a canvas. Text wider than the maximum width is made smaller to fit. BDScript 2 only.

## Syntax
```
$canvasText[Canvas ID;Text;X;Y;Size;(Color;Align;Max width;Font)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `Text` `(Type: String || Flag: Emptiable)`: The text to draw.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top of the text.
- `Size` `(Type: Float || Flag: Required)`: A font size from `8` to `200`.
- `Color` `(Type: Color || Flag: Vacantable)`: Defaults to white.
- `Align` `(Type: Enum || Flag: Vacantable)`: `left`, `center`, or `right`; defaults to `left`.
- `Max width` `(Type: Float || Flag: Vacantable)`: The maximum text width in pixels.
- `Font` `(Type: Enum || Flag: Vacantable)`: `regular`, `bold`, or `orbitron`; defaults to `regular`.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasText[review_canvas;BDFD Canvas;200;160;32;#FFFFFF;center;360;bold]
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
  - url: ../assets/canvas-previews/canvasText.png
```

~~~admonish warning title="Text limit"
Text longer than 500 characters is not supported. Letters that the selected font does not contain are skipped.
~~~

~~~admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
~~~
