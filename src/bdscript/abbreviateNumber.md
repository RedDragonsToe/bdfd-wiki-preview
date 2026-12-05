# $abbreviateNumber

Shortens a number with K, M, B or T, e.g. 1500 becomes 1.5K. Extra decimals are cut, not rounded

## Syntax
```
$abbreviateNumber[Number;(Decimals)]
```

### Parameters
- `Number` `(Type: Float, Integer || Flag: Required)`
- `Decimals` `(Type: Integer || Flag: Vacantable)`: 0-10, 1 when empty

## Example
```
$nomention
$abbreviateNumber[67676767;1]
```
