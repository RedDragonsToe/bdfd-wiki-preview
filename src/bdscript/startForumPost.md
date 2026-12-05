# $startForumPost

Creates a post in a forum or media channel. Tags are tag names or IDs separated by commas (at most 5). If <yes> is provided as the last argument, the post's ID is returned. Requires the Send Messages permission

## Syntax
```
$startForumPost[Forum channel ID;Title;Content;(Tags;Return post ID)]
```

### Parameters
- `Forum channel ID` `(Type: Snowflake || Flag: Required)`
- `Title` `(Type: String || Flag: Required)`
- `Content` `(Type: String || Flag: Required)`
- `Tags` `(Type: String || Flag: Vacantable)`
- `Return post ID` `(Type: Bool || Flag: Optional)`

## Example
```
$nomention
$startForumPost[Post Channel ID;Weekly discussion;What topic should we cover next?;Tag #1, Tag #2;yes]
```
