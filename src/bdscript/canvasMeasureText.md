# $canvasMeasureText
Returns how wide `$canvasText` would draw the text, in pixels. BDScript 2 only.

## Syntax
```
$canvasMeasureText[Text;Size;(Font)]
```

### Parameters
- `Text` `(Type: String || Flag: Emptiable)`: The text to measure.
- `Size` `(Type: Float || Flag: Required)`: A font size from `8` to `200`.
- `Font` `(Type: Enum || Flag: Vacantable)`: `regular`, `bold`, or `orbitron`; defaults to `regular`.

## Example
```
$nomention
$canvasMeasureText[Hello, BDFD;24;bold]
```

The measured width depends on BDFD's font metrics, so the Discord preview uses a placeholder rather than an invented result.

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
  content: "[measured width in pixels]"
```

~~~admonish question title="What is this?"
How [`$canvasText[]`](./canvasText.md) draws text on a canvas?
~~~
