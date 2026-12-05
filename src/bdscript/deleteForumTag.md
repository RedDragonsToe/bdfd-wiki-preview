# $deleteForumTag

Deletes a tag, by name or ID, from a forum or media channel. Requires the Manage Channels permission

## Syntax
```
$deleteForumTag[Channel ID;Tag name/ID]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Tag name/ID` `(Type: String || Flag: Required)`

## Example
```
$nomention
$deleteForumTag[Forum Channel ID;Announcements]
```
