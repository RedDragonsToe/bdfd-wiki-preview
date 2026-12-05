# $voiceMembers

Returns the IDs of the users in a voice or stage channel. The bot starts tracking voice channels the next time it starts after this function is added

## Syntax
```
$voiceMembers[Channel ID;(Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Separator` `(Type: String || Flag: Vacantable)`

## Example
```
$nomention
Result: $voiceMembers[Channel ID;, ]
```
