# $cloneChannel

Creates a copy of the given channel with the same name, topic, permissions and position. Leave the channel ID empty to use the current channel. If <yes> is provided as a second argument, the new channel's ID is returned

## Syntax
```
$cloneChannel[Channel ID;(Return new channel ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Return new channel ID` `(Type: Bool || Flag: Optional)`

## Example
```
$nomention
$cloneChannel[$channelID;yes]
```
