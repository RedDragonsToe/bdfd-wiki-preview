# $modifyServer

Modifies the server's settings. Empty arguments (or !unchanged) are left as they are; use !clear to remove the icon, banner, description or a channel. Image URLs must point to PNG, JPEG, GIF or WebP files up to 10 MB. Requires the Manage Server permission

## Syntax
```
$modifyServer[Name;(Icon URL;Banner URL;Description;System channel ID;Rules channel ID;AFK channel ID;AFK timeout;Verification level)]
```

### Parameters
- `Name` `(Type: String || Flag: Emptiable)`
- `Icon URL` `(Type: String || Flag: Vacantable)`
- `Banner URL` `(Type: String || Flag: Vacantable)`: Needs boost level 2
- `Description` `(Type: String || Flag: Vacantable)`: Only shown in Community servers
- `System channel ID` `(Type: String || Flag: Vacantable)`
- `Rules channel ID` `(Type: String || Flag: Vacantable)`: Community servers only
- `AFK channel ID` `(Type: String || Flag: Vacantable)`
- `AFK timeout` `(Type: Duration || Flag: Vacantable)`: 1m, 5m, 15m, 30m or 1h
- `Verification level` `(Type: Enum || Flag: Vacantable)`: none/low/medium/high/veryHigh

## Example
```
$nomention
$modifyServer[BDFD Test Server;https://cdn.discordapp.com/embed/avatars/0.png;;A server for testing BDFD commands.;$channelID;$channelID;AFK Channel ID;1m;low]
```
