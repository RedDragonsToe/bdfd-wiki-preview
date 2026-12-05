# $serverMute

Server mutes or unmutes a member in voice channels. The member must be in a voice channel. Requires the Mute Members permission

## Syntax
```
$serverMute[User ID;(Mute)]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Required)`
- `Mute` `(Type: Bool || Flag: Vacantable)`: Defaults to yes

## Example
```
$nomention
$serverMute[$authorID;yes]
```
