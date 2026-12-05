# $deleteEmojis

Deletes the given custom emojis from the server. Leave the guild ID empty to use the current server. Nothing is deleted if any of the emojis is not found

## Syntax
```
$deleteEmojis[Guild ID;Emoji ID/Name;...]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`
- `Emoji ID/Name` `(Type: String || Flag: Required)`

## Example
```
$nomention
$deleteEmojis[$guildID;BDFDTestEmoji]
```
