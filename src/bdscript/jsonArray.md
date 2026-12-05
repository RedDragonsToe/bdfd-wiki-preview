# $jsonArray

Mark a specific JSON key as an array

## Syntax
```
$jsonArray[Key;...]
```

### Parameters
- `Key` `(Type: String || Flag: Required)`

## Example
```
$nomention
$jsonParse[{
    "games": ""
}]

Non-array `games` key:
$jsonPretty[4]

$jsonArray[games]

Array `games` key:
$optOff[$jsonPretty[4]]
```
