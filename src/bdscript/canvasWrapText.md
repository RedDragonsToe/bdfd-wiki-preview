# $canvasWrapText
Draws text over several lines on a canvas. BDScript 2 only.

## Syntax
```
$canvasWrapText[Canvas ID;Text;X;Y;Width;Size;(Color;Align;Max lines;Font)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `Text` `(Type: String || Flag: Emptiable)`: The text to draw.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top of the first line.
- `Width` `(Type: Float || Flag: Required)`: The width at which lines are broken.
- `Size` `(Type: Float || Flag: Required)`: A font size from `8` to `200`.
- `Color` `(Type: Color || Flag: Vacantable)`: Defaults to white.
- `Align` `(Type: Enum || Flag: Vacantable)`: `left`, `center`, or `right`; defaults to `left`.
- `Max lines` `(Type: Integer || Flag: Vacantable)`: From `2` to `50`; defaults to `10`.
- `Font` `(Type: Enum || Flag: Vacantable)`: `regular`, `bold`, or `orbitron`; defaults to `regular`.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasWrapText[review_canvas;A text block that wraps across several lines.;24;48;352;24;#FFFFFF;left;4;regular]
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
  - url: ../assets/canvas-previews/canvasWrapText.png
```

~~~admonish warning title="Text limit"
Text longer than 500 characters is not supported. Letters that the selected font does not contain are skipped.
~~~

~~~admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
~~~
