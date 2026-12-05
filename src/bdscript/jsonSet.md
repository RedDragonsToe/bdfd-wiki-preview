# $jsonSet

Set the a JSON value at a specific key

## Syntax
```
$jsonSet[Key;...;Value]
```

### Parameters
- `Key` `(Type: String || Flag: Required)`
- `Value` `(Type: Bool, Integer, String, Float || Flag: Required)`

## Example
```
$nomention
    $jsonParse[{}]

    $jsonSet[balance;$message]

    Balance key was set to: $json[balance]
```
