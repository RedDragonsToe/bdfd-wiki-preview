# $deleteStickers

Deletes the given stickers from the server. Leave the guild ID empty to use the current server. Nothing is deleted if any of the stickers is not found

## Syntax
```
$deleteStickers[Guild ID;Sticker ID/Name;...]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`
- `Sticker ID/Name` `(Type: String || Flag: Required)`

## Example
```
$nomention
$deleteStickers[$guildID;BDFDTestSticker]
```
