# $jsonArrayAppend

Append a value at the end of a specific JSON array

## Syntax
```
$jsonArrayAppend[Key;...;Value]
```

### Parameters
- `Key` `(Type: String || Flag: Emptiable)`
- `Value` `(Type: Bool, Integer, String, Float || Flag: Required)`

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

$onlyIf[$jsonExists[computer;0;apps;$message[1;BDFD Test]]==true;The specified category doesn't exist! Available categories are `software` and `games`]

$var[value;$replaceText[$message;$message[1;BDFD Test] ;;1]]

$jsonArrayAppend[computer;0;apps;$message[1;BDFD Test];$var[value]]

A new app was added to the `$message[1;BDFD Test]` category!
Current apps in the `$message[1;BDFD Test]` category: $json[computer;0;apps;$message[1;BDFD Test]]
```
