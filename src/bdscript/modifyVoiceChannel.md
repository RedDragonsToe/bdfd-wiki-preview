# $modifyVoiceChannel

Changes the settings of a voice or stage channel. Leave an argument empty (or use !unchanged) to keep its current value. Region <auto> lets Discord pick the region. Requires the Manage Channels permission

## Syntax
```
$modifyVoiceChannel[Channel ID;(Bitrate;User limit;Region;Video quality)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Bitrate` `(Type: Integer || Flag: Vacantable)`: In kbps, 8-96 (up to 384 with server boosts)
- `User limit` `(Type: Integer || Flag: Vacantable)`: 0 for no limit, up to 99 for voice channels and 10000 for stage channels
- `Region` `(Type: String || Flag: Vacantable)`: auto, or a voice region ID such as us-east, rotterdam or japan
- `Video quality` `(Type: Enum || Flag: Vacantable)`: auto/full

## Example
```
$nomention
$modifyVoiceChannel[Channel ID;8;1;us-west;full]
```
