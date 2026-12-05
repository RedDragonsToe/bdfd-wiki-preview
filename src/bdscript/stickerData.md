# $stickerData

Returns information about a sticker. Server stickers can be found by ID or name; any other sticker (e.g. a standard one) by ID. `creatorID` needs the Manage Expressions permission

## Syntax
```
$stickerData[Sticker ID/Name;Property;(Guild ID)]
```

### Parameters
- `Sticker ID/Name` `(Type: String || Flag: Required)`
- `Property` `(Type: Enum || Flag: Required)`: id/name/description/tags/format/url/available/creatorID/guildID/type/packID
- `Guild ID` `(Type: Snowflake || Flag: Vacantable)`: Defaults to the current server

## Example
```
$nomention
Result: $stickerData[BDFDTestSticker;type;$guildID]
```
