# $canvasCreate
Starts a canvas to draw a picture on. Without a color, the canvas is transparent. BDScript 2 only.

## Syntax
```
$canvasCreate[Canvas ID;Width;Height;(Color)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID used by other canvas functions to select this canvas.
- `Width` `(Type: Integer || Flag: Required)`: The canvas width in pixels.
- `Height` `(Type: Integer || Flag: Required)`: The canvas height in pixels.
- `Color` `(Type: Color || Flag: Vacantable)`: The background color; defaults to transparent.

## Example
```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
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

~~~admonish warning title="Canvas size limit"
You can create at most two canvases per command. Each side can be at most 2,000 pixels, and the total area can be at most 1.5 million pixels.
~~~
