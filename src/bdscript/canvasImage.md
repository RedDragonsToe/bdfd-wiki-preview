# $canvasImage
Draws an image from a link on a canvas. Supported formats are PNG, JPEG, WebP, and the first frame of a GIF. BDScript 2 only.

## Syntax
```
$canvasImage[Canvas ID;Url;X;Y;Width;Height;(Corner radius;Fit;Opacity)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `Url` `(Type: URL || Flag: Required)`: The image link.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top.
- `Width` `(Type: Float || Flag: Required)`: The image width in pixels.
- `Height` `(Type: Float || Flag: Required)`: The image height in pixels.
- `Corner radius` `(Type: Float || Flag: Vacantable)`: The image's corner radius in pixels.
- `Fit` `(Type: Enum || Flag: Vacantable)`: `cover`, `contain`, or `stretch`; defaults to `cover`.
- `Opacity` `(Type: Float || Flag: Vacantable)`: From `0` to `100`; defaults to `100`.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasImage[review_canvas;https://cdn.discordapp.com/embed/avatars/0.png;20;20;128;128;16;contain]
$canvasAttach[review_canvas;review.png]
```

The preview is drawn in your browser from this example. It is illustrative and does not execute BDScript; the external image is represented by a neutral placeholder.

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
  - url: ../assets/canvas-previews/canvasImage.png
```

~~~admonish warning title="Image limit"
Lossless WebP is supported only up to about 130 KB. A canvas can contain at most six images, avatars, and emojis combined.
~~~

~~~admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
~~~
