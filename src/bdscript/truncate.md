# $truncate

Cuts a number to the given decimal places without rounding

## Syntax
```
$truncate[Number;(Decimals)]
```

### Parameters
- `Number` `(Type: Integer, Float || Flag: Required)`
- `Decimals` `(Type: Integer || Flag: Vacantable)`: 0-10, 0 when empty

## Example
```
$nomention
$truncate[1.5;1]
```
