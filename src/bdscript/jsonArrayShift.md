# $jsonArrayShift

Shift a JSON array to the left (remove the first value).

## Syntax
```
$jsonArrayShift[Key;...]
```

### Parameters
- `Key` `(Type: String || Flag: Emptiable)`

## Example
```
$nomention
$jsonParse[{
    "music": ["Paranoid - MADKID", "Ping! 2 - Exyl", "Tokyo - Leat'eq"\]
}]

Removed: $jsonArrayShift[music]

Current music:
> $jsonJoinArray[music;, ]
```
