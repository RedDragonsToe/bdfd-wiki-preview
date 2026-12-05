# $jsonUnset

Unset a specific JSON key

## Syntax
```
$jsonUnset[Key;...]
```

### Parameters
- `Key` `(Type: String || Flag: Required)`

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
Tag: $json[tag]
Age: $json[identity;age] years old

$jsonUnset[username]
$jsonUnset[tag]
$jsonUnset[identity;age]

$optOff[Username: $json[username]
Tag: $json[tag]
Age: $json[identity;age] years old]
```
