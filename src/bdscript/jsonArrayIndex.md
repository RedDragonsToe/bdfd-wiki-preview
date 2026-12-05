# $jsonArrayIndex

Get array index of a given value. Returns -1 if not found. Returns empty if no json function was executed or $jsonClear was executed

## Syntax
```
$jsonArrayIndex[Key;...;Value]
```

### Parameters
- `Key` `(Type: String || Flag: Emptiable)`
- `Value` `(Type: Float, Integer, String || Flag: Emptiable)`

## Example
```
$nomention
$jsonParse[{
    "computer": [{
        "apps": {
            "software": ["BlueStacks", "Krita", "Visual Studio Code"\],
            "games": ["GTA 5", "RDR 2", "CS:GO", "Cyberpunk 2077"\]
        }
    },{
        "cpu": "Intel",
        "gpu": "NVIDIA",
        "ram": "XPG"
    }\]
}]

The $message's index in `apps/software` is $jsonArrayIndex[computer;0;apps;software;$message].
```
