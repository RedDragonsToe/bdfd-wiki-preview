# $appEmoji

Returns an application emoji (uploaded to the bot itself, usable in every server). Returns the emoji ready to use in a message unless another property is given

## Syntax
```
$appEmoji[Emoji ID/Name;(Property)]
```

### Parameters
- `Emoji ID/Name` `(Type: String || Flag: Required)`
- `Property` `(Type: Enum || Flag: Vacantable)`: mention/id/name/animated/url

## Example
```
$nomention
Result: $appEmoji[BDFDTestEmoji;mention]
```
