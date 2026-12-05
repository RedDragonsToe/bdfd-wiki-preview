# $forumTags

Returns the names of the tags available in a forum or media channel. Leave the channel ID empty to use the current post's forum

## Syntax
```
$forumTags[Channel ID;(Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Separator` `(Type: String || Flag: Optional)`

## Example
```
$nomention
Result: $forumTags[Forum Channel ID;, ]
```
