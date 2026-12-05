# $modifySticker

Changes a server sticker's name, description or tags. Leave a field empty to keep it. Requires the Manage Expressions permission

## Syntax
```
$modifySticker[Sticker ID/Name;Name;(Description;Tags;Guild ID)]
```

### Parameters
- `Sticker ID/Name` `(Type: String || Flag: Required)`
- `Name` `(Type: String || Flag: Emptiable)`: 2-30 characters
- `Description` `(Type: String || Flag: Vacantable)`: 2-100 characters
- `Tags` `(Type: String || Flag: Vacantable)`: Autocomplete/suggestion tags, max 200 characters
- `Guild ID` `(Type: Snowflake || Flag: Vacantable)`: Defaults to the current server

## Example
```
$nomention
$modifySticker[BDFDTestSticker;BDFDUpdatedSticker;Updated sticker description.;testing;$guildID]
```
