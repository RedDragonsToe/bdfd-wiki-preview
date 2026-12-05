# $jsonArrayUnshift

Unshift a JSON array. Adds the value in the front of the array

## Syntax
```
$jsonArrayUnshift[Key;...;Value]
```

### Parameters
- `Key` `(Type: String || Flag: Emptiable)`
- `Value` `(Type: Float, Bool, Integer, String || Flag: Required)`

## Example
```
$nomention
$jsonParse[{
    "music": ["Paranoid - MADKID", "Ping! 2 - Exyl", "Tokyo - Leat'eq"\]
}]

$jsonArrayUnshift[music;Side Character - Cloudfodder]

Music:
> $jsonJoinArray[music;, ]
```
