# $removeUserReaction

Removes one user's reaction from a message. The user defaults to the command author. Needs the Manage Messages permission for other users' reactions

## Syntax
```
$removeUserReaction[Channel ID;Message ID;Emoji;(User ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Message ID` `(Type: Snowflake || Flag: Required)`
- `Emoji` `(Type: Emoji || Flag: Required)`
- `User ID` `(Type: Snowflake || Flag: Vacantable)`

## Example
```
$nomention
$removeUserReaction[$channelID;$messageID;👍;$authorID]
```
