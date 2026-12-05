# $channelWebhooks

Lists the webhooks of a channel in the current server, one property per webhook. `url` is only returned for webhooks this bot created and is empty for the rest. Requires the Manage Webhooks permission

## Syntax
```
$channelWebhooks[Channel ID;(Property;Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: Defaults to the current channel
- `Property` `(Type: Enum || Flag: Vacantable)`: id/name/url/channelID/creatorID/type. Defaults to id. Type is incoming/follower/application
- `Separator` `(Type: String || Flag: Vacantable)`

## Example
```
$nomention
$channelWebhooks[$channelID;url;, ]
```
