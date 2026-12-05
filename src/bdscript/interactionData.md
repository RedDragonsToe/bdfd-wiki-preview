# $interactionData

Returns data about the current interaction. type: applicationCommand/messageComponent/autocomplete/modalSubmit. context: server/botDM/privateChannel. installType: server/user/both. commandType: slash/user/message. appPermissions: the bot's permissions in the channel as a number

## Syntax
```
$interactionData[Property]
```

### Parameters
- `Property` `(Type: Enum || Flag: Required)`: id/applicationID/type/locale/guildLocale/appPermissions/context/installType/targetID/commandType

## Example
```
$nomention
Result: $interactionData[context]
```
