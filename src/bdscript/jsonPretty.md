# $jsonPretty

Turns custom JSON into a pretty string value. Returns an empty string if no json function was executed or $jsonClear was executed

## Syntax
```
$jsonPretty[(Indent length)]
```

### Parameters
- `Indent length` `(Type: Integer || Flag: Optional)`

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
