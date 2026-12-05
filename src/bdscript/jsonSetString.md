# $jsonSetString

Set the a JSON value at a specific key. Always sets this key to a string value

## Syntax
```
$jsonSetString[Key;...;Value]
```

### Parameters
- `Key` `(Type: String || Flag: Required)`
- `Value` `(Type: String || Flag: Emptiable)`

## Example
```
$nomention
    $jsonParse[{}]

    $jsonSetString[balance;$message]

    Balance key was set to: $json[balance]
```
