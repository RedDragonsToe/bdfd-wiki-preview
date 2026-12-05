# $channelInvites

Lists the channel's invites, one property per invite. Requires the Manage Channels permission

## Syntax
```
$channelInvites[Channel ID;(Property;Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: Defaults to the current channel
- `Property` `(Type: Enum || Flag: Vacantable)`: code/url/uses/maxUses/maxAge/inviterID/channelID/temporary/createdAt/expiresAt. Defaults to code. Timestamps are in unix seconds; `expiresAt` is empty for invites that never expire
- `Separator` `(Type: String || Flag: Vacantable)`

## Example
```
$nomention
$channelInvites[$channelID;maxUses;, ]
```
