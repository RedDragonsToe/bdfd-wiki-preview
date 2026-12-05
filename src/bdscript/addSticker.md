# $addSticker

Adds a sticker to the server from a PNG, APNG, GIF or Lottie JSON file (max 512 KB) and if <return sticker ID> is set to 'yes' the new sticker's ID is returned

## Syntax
```
$addSticker[Name;Url;Tags;(Description;Return sticker ID;Guild ID)]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`: 2-30 characters
- `Url` `(Type: URL || Flag: Required)`
- `Tags` `(Type: String || Flag: Required)`: Autocomplete/suggestion tags, max 200 characters
- `Description` `(Type: String || Flag: Vacantable)`: Empty or 2-100 characters
- `Return sticker ID` `(Type: Bool || Flag: Vacantable)`
- `Guild ID` `(Type: Snowflake || Flag: Vacantable)`: Defaults to the current server

## Example
```
$nomention
$addSticker[BDFDTestSticker;https://samplelib.com/png/sample-hut-400x300.png;testing;Sticker for BDFD testing.;yes;$guildID]
```
