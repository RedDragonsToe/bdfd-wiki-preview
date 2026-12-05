# $canvasAttach
Draws a canvas and attaches it to the response message. BDScript 2 only.

## Syntax
```
$canvasAttach[Canvas ID;(File name)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to attach.
- `File name` `(Type: String || Flag: Vacantable)`: The attachment name. Use `.png` or `.jpg`; defaults to `canvas.jpg`.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasAttach[review_canvas;review.png]
```

The Discord preview uses a mock image so you can review the attachment layout; BDFD creates the actual image at runtime.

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
  - url: ../assets/canvas-previews/canvasAttach.png
```

~~~admonish warning title="Drawing limit"
Premium bots can draw five pictures per minute. Other bots can draw one picture every three minutes. A `.png` file keeps transparency; a `.jpg` file is smaller.
~~~

~~~admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) starts a canvas?
~~~
