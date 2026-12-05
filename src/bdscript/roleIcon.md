# $roleIcon

Sets a role's icon to an image URL, a custom emoji or a standard emoji, or removes it when empty. The server needs boost level 2, and the bot needs the Manage Roles permission

## Syntax
```
$roleIcon[Role ID;Image URL/Emoji]
```

### Parameters
- `Role ID` `(Type: Snowflake || Flag: Required)`
- `Image URL/Emoji` `(Type: String || Flag: Emptiable)`: A PNG, JPEG or WebP up to 256 KB, a custom emoji or a standard emoji. Empty removes the icon

## Example
```
$nomention
$roleIcon[Role ID;https://cdn.discordapp.com/embed/avatars/0.png]
```
