# $createInvite

Creates an invite to the channel and returns its URL. Requires the Create Invite permission

## Syntax
```
$createInvite[Channel ID;(Max age;Max uses;Temporary;Unique)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: Defaults to the current channel
- `Max age` `(Type: Duration || Flag: Vacantable)`: How long the invite is valid, e.g. `12h`. `0` never expires; at most 7 days, defaults to 1 day. A plain number is in seconds
- `Max uses` `(Type: Integer || Flag: Vacantable)`: 0-100, `0` (default) means unlimited
- `Temporary` `(Type: Bool || Flag: Vacantable)`: Kick members who joined with it when they disconnect, unless they got a role
- `Unique` `(Type: Bool || Flag: Vacantable)`: Always create a new invite instead of reusing a similar one

## Example
```
$nomention
Result: $createInvite[$channelID;1m;1;yes;yes]
```
