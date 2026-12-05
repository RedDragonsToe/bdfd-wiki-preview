# $jsonClear

Clears current custom JSON value

## Syntax
```
$jsonClear
```

## Example
```
$nomention
$jsonParse[{
    "username": "NightNutSky",
    "tag": "6700",
    "identity": {
        "age": 16
    }
}]

Username: $json[username]
$jsonClear
Username: $optOff[$json[username]]
```
