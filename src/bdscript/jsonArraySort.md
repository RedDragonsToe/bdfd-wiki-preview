# $jsonArraySort

Sort a specific JSON array

## Syntax
```
$jsonArraySort[Key;...]
```

### Parameters
- `Key` `(Type: String || Flag: Emptiable)`

## Example
```
$nomention
$jsonParse[{
  "data": ["Oranges", "banana", 10, "apple", "Apples", 2, 30\]
}]

$jsonArraySort[data]

After sorting:
> $json[data]
```
