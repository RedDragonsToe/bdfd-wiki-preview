# $addChannelSelect

Adds a channel select menu to the message. Components v2 feature.

## Syntax
```
$addChannelSelect[Select Menu ID;Placeholder;Min Values;Max Values;Disabled;Action Row ID / Label ID;(Channel Types)]
```

### Parameters
- `Select Menu ID` `(Type: String || Flag: Required)`: ID used in the command trigger, see the wiki for details.
- `Placeholder` `(Type: String || Flag: Emptiable)`: Placeholder text shown when nothing is selected.
- `Min Values` `(Type: Integer || Flag: Emptiable)`: Minimum number of channels that must be selected (0-25).
- `Max Values` `(Type: Integer || Flag: Emptiable)`: Maximum number of channels that can be selected (1-25).
- `Disabled` `(Type: Bool || Flag: Emptiable)`: Whether the select menu is disabled.
- `Action Row ID / Label ID` `(Type: String || Flag: Required)`: ID of the action row to attach this select menu to, or in a modal the ID of the label created with $addLabel.
- `Channel Types` `(Type: String || Flag: Vacantable)`: Comma-separated channel types to filter (text, voice, category, announcement, thread, stage, forum). Empty for all.

## Example
```
$nomention
$addActionRow[actionRowID]
$addChannelSelect[channelSelectID;Choose a channel;1;1;no;actionRowID;text]
```
