# $jsonExists

Check if the specific JSON key exists in the current JSON object. Returns an empty string if no json function was executed or $jsonClear was executed

## Syntax
```
$jsonExists[Key;...]
```

### Parameters
- `Key` `(Type: String || Flag: Required)`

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

$onlyIf[$jsonExists[computer;0;apps;$message]==true;The specified category doesn't exist! Available categories are `software` and `games`]
The count of the `$message` apps is $jsonArrayCount[computer;0;apps;$message].
```
