# $serverInvites

Lists the server's invites, one property per invite. Requires the Manage Server permission

## Syntax
```
$serverInvites[Guild ID;(Property;Separator)]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: Defaults to the current server
- `Property` `(Type: Enum || Flag: Vacantable)`: code/url/uses/maxUses/maxAge/inviterID/channelID/temporary/createdAt/expiresAt. Defaults to code. Timestamps are in unix seconds; `expiresAt` is empty for invites that never expire
- `Separator` `(Type: String || Flag: Vacantable)`

## Example
```
$nomention
$serverInvites[$guildID;code;, ]
```
