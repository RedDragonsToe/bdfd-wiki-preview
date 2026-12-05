# $jsonArrayReverse

Reverse a specific JSON array

## Syntax
```
$jsonArrayReverse[Key;...]
```

### Parameters
- `Key` `(Type: String || Flag: Emptiable)`

## Example
```
$nomention
$jsonParse[{
  "fruits": ["apple", "orange", "banana", "grape"\]
}]

$jsonArrayReverse[fruits]

After reversing:
> $json[fruits]
```
