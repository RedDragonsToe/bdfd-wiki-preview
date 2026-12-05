# $addStringSelect

Adds a string select menu to the message with custom options. Use $addStringSelectOption to add options. Components v2 feature.

## Syntax
```
$addStringSelect[Select Menu ID;Placeholder;Min Values;Max Values;Disabled;Action Row ID / Label ID]
```

### Parameters
- `Select Menu ID` `(Type: String || Flag: Required)`: ID used in the command trigger, see the wiki for details.
- `Placeholder` `(Type: String || Flag: Emptiable)`: Placeholder text shown when nothing is selected.
- `Min Values` `(Type: Integer || Flag: Emptiable)`: Minimum number of items that must be selected (0-25).
- `Max Values` `(Type: Integer || Flag: Emptiable)`: Maximum number of items that can be selected (1-25).
- `Disabled` `(Type: Bool || Flag: Emptiable)`: Whether the select menu is disabled.
- `Action Row ID / Label ID` `(Type: String || Flag: Required)`: ID of the action row to attach this select menu to, or in a modal the ID of the label created with $addLabel.

## Example
```
$nomention
$addStringSelect[stringSelectID;Choose an option;1;1;yes;actionRowID]
```
