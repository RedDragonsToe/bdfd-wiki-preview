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
  content: "[measured width in pixels]"
```

~~~admonish question title="What is this?"
How [`$canvasText[]`](./canvasText.md) draws text on a canvas?
~~~
