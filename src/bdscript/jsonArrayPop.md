# $jsonArrayPop

Pop a value from a JSON array (remove the last value)

## Syntax
```
$jsonArrayPop[Key;...]
```

### Parameters
- `Key` `(Type: String || Flag: Emptiable)`

## Example
```
$nomention
$jsonParse[{
    "music": ["Paranoid - MADKID", "Ping! 2 - Exyl", "Tokyo - Leat'eq"\]
}]

Removed: $jsonArrayPop[music]

Current music:
> $jsonJoinArray[music;, ]
```
