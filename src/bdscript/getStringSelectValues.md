# $getStringSelectValues

Returns all selected values from a string select interaction, joined by a separator. Use inside $onInteraction callback.

## Syntax
```
$getStringSelectValues[Separator;(Limit)]
```

### Parameters
- `Separator` `(Type: String || Flag: Emptiable)`: The separator to use between values.
- `Limit` `(Type: Integer || Flag: Vacantable)`: Maximum number of values to return (0 for all).

## Example
```
$nomention
Result: $getStringSelectValues[, ;1]
```
