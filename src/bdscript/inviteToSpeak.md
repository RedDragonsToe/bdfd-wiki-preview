# $inviteToSpeak

Invites a listener in a stage channel to speak. Requires the Mute Members permission

## Syntax
```
$inviteToSpeak[User ID;(Channel ID)]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Required)`
- `Channel ID` `(Type: Snowflake || Flag: Vacantable)`: The stage channel the user is in. Defaults to the one they're in

## Example
```
$nomention
$inviteToSpeak[$authorID;Stage Channel ID]
```
