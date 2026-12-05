# $setPostTags

Replaces the tags of a forum post with the given tag names or IDs (at most 5). Leave the tag empty to remove every tag. Leave the post ID empty to use the current post. Requires the Manage Threads permission

## Syntax
```
$setPostTags[Post ID;Tag name/ID;...]
```

### Parameters
- `Post ID` `(Type: Snowflake || Flag: Emptiable)`
- `Tag name/ID` `(Type: String || Flag: Emptiable)`

## Example
```
$nomention
$setPostTags[$channelID;Tag #1;Tag #2]
```
