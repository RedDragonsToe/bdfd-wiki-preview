# $serverDeafen

Server deafens or undeafens a member in voice channels. The member must be in a voice channel. Requires the Deafen Members permission

## Syntax
```
$serverDeafen[User ID;(Deafen)]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Required)`
- `Deafen` `(Type: Bool || Flag: Vacantable)`: Defaults to yes

## Example
```
$nomention
$serverDeafen[$authorID;yes]
```
