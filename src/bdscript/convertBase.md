# $convertBase

Converts a whole number between bases, e.g. ff from base 16 to 255 in base 10

## Syntax
```
$convertBase[Number;From base;To base]
```

### Parameters
- `Number` `(Type: String || Flag: Required)`: Base 16 accepts a # or 0x prefix, base 8 0o and base 2 0b
- `From base` `(Type: Integer || Flag: Required)`: 2-36
- `To base` `(Type: Integer || Flag: Required)`: 2-36

## Example
```
$nomention
$convertBase[255;25;10]
```
