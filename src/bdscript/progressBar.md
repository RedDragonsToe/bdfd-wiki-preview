# $progressBar

Draws a text progress bar for Current out of Max

## Syntax
```
$progressBar[Current;Max;(Length;Filled;Empty)]
```

### Parameters
- `Current` `(Type: Integer, Float || Flag: Required)`
- `Max` `(Type: Float, Integer || Flag: Required)`
- `Length` `(Type: Integer || Flag: Vacantable)`: Number of symbols, 1-100, 10 when empty
- `Filled` `(Type: String || Flag: Vacantable)`: Symbol for the filled part, ▰ when empty
- `Empty` `(Type: String || Flag: Vacantable)`: Symbol for the empty part, ▱ when empty

## Example
```
$nomention
$progressBar[5;10;10;#;-]
```
