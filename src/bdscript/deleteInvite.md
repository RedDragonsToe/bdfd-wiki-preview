# $deleteInvite

Deletes (revokes) an invite by its code or link. Requires the Manage Channels permission on the invite's channel or Manage Server

## Syntax
```
$deleteInvite[Invite code/link]
```

### Parameters
- `Invite code/link` `(Type: String || Flag: Required)`

## Example
```
$nomention
$deleteInvite[inviteCode]
Done, invitation deleted.
```
