# $addAppEmoji

Uploads an application emoji (usable in every server the bot is in) from a PNG, JPEG, GIF or WebP image of at most 256 KB. If <Return emoji> is `yes` the new emoji is returned, ready to use in a message

## Syntax
```
$addAppEmoji[Name;Url;(Return emoji)]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`: 2-32 characters: letters, digits and underscores
- `Url` `(Type: URL || Flag: Required)`
- `Return emoji` `(Type: Bool || Flag: Vacantable)`

## Example
```
$nomention
$addAppEmoji[BDFDTestEmoji;https://avatars.githubusercontent.com/u/63750675?s=100;yes]
```
