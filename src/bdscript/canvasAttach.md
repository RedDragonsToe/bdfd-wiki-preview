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

~~~admonish warning title="Drawing limit"
Premium bots can draw five pictures per minute. Other bots can draw one picture every three minutes. A `.png` file keeps transparency; a `.jpg` file is smaller.
~~~

~~~admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) starts a canvas?
~~~
