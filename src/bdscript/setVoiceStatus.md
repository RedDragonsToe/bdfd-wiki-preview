# $setVoiceStatus

Sets the status text shown under a voice channel. Discord only shows it while someone is in the channel and clears it when the channel empties. Leave the text empty to clear it. Requires the Set Voice Channel Status and Manage Channels permissions

## Syntax
```
$setVoiceStatus[Channel ID;(Text)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Text` `(Type: String || Flag: Vacantable)`

## Example
```
$nomention
$setVoiceStatus[Channel ID;Community Q&A is starting]
```
