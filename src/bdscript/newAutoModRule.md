# $newAutoModRule

Starts building an AutoMod rule. Add keywords with `$addAutoModKeyword`, actions with `$addAutoModAction` and exemptions with `$autoModExempt`, then create it with `$createAutoModRule`. Mention limit (1-50, default 20) and raid protection only apply to mentionSpam rules

## Syntax
```
$newAutoModRule[Name;Trigger;(Mention limit;Raid protection)]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`
- `Trigger` `(Type: Enum || Flag: Required)`: keyword/spam/keywordPreset/mentionSpam/memberProfile
- `Mention limit` `(Type: Integer || Flag: Vacantable)`
- `Raid protection` `(Type: Bool || Flag: Vacantable)`

## Example
```
$nomention
$newAutoModRule[BDFD AntiRaid;mentionSpam;;yes]
$addAutoModAction[block]
$createAutoModRule[yes]
```
