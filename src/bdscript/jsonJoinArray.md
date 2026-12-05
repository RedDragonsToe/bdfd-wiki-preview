# $jsonJoinArray

Join a JSON array under the specified key with the given separator. Returns empty if no json function was executed or $jsonClear was executed

## Syntax
```
$jsonJoinArray[Key;...;Separator]
```

### Parameters
- `Key` `(Type: String || Flag: Emptiable)`
- `Separator` `(Type: String || Flag: Emptiable)`

## Example
```
$nomention
$jsonParse[{
    "music": ["Paranoid - MADKID", "Ping! 2 - Exyl", "Tokyo - Leat'eq"\]
}]

Music:
> $jsonJoinArray[music;, ]
```
