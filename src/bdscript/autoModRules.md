# $autoModRules

Lists the server's AutoMod rules. trigger returns keyword/spam/keywordPreset/mentionSpam/memberProfile. Requires the Manage Server permission

## Syntax
```
$autoModRules[Separator;(Property)]
```

### Parameters
- `Separator` `(Type: String || Flag: Emptiable)`
- `Property` `(Type: Enum || Flag: Optional)`: id/name/trigger/enabled

## Example
```
$nomention
Result: $autoModRules[, ;name]
```
