# $addForumTag

Adds a tag to a forum or media channel (at most 20 tags, names up to 20 characters). Moderated tags can only be applied by members with the Manage Threads permission. If <yes> is provided as the last argument, the new tag's ID is returned. Requires the Manage Channels permission

## Syntax
```
$addForumTag[Channel ID;Name;(Emoji;Moderated;Return tag ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Name` `(Type: String || Flag: Required)`
- `Emoji` `(Type: Emoji || Flag: Vacantable)`
- `Moderated` `(Type: Bool || Flag: Optional)`
- `Return tag ID` `(Type: Bool || Flag: Optional)`

## Example
```
$nomention
$addForumTag[$channelID;Announcements;👍;no;yes]
```
