# $modifyBotMember

Changes the bot's profile in one server: nickname, avatar, banner and bio. Use !unchanged to keep a field; an empty value resets it to the bot's global profile. Images must be PNG, JPEG, GIF or WebP, up to 10 MB. The nickname needs the Change Nickname permission

## Syntax
```
$modifyBotMember[Guild ID;(Nickname;Avatar URL;Banner URL;Bio)]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`
- `Nickname` `(Type: String || Flag: Vacantable)`
- `Avatar URL` `(Type: URL || Flag: Vacantable)`
- `Banner URL` `(Type: URL || Flag: Vacantable)`
- `Bio` `(Type: String || Flag: Vacantable)`

## Example
```
$nomention
$modifyBotMember[$guildID;BDFD Test Bot;https://avatars.githubusercontent.com/u/63750675?s=100;https://avatars.githubusercontent.com/u/63750675?s=100;A helpful assistant for this server.]
```
