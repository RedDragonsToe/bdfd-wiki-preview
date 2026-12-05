# $jsonParse

Parse a JSON string into a object

## Syntax
```
$jsonParse[JSON string]
```

### Parameters
- `JSON string` `(Type: String || Flag: Required)`

## Example
```
$nomention
$jsonParse[{
    "balance": 788895455566645444567
}]

Balance key: $json[balance]
```
