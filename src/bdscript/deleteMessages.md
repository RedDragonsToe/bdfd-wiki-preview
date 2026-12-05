# $deleteMessages

Deletes the given messages in one call (up to 100, not older than 14 days). Needs the Manage Messages permission

## Syntax
```
$deleteMessages[Channel ID;Message ID;...]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Message ID` `(Type: Snowflake || Flag: Required)`

## Example
```
$nomention
$deleteMessages[$channelID;$messageID]
```
