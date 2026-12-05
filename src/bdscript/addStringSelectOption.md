# $addStringSelectOption

Adds an option to a string select menu. Must be called after $addStringSelect.

## Syntax
```
$addStringSelectOption[Label;Value;Description;Emoji;Default;Select Menu ID]
```

### Parameters
- `Label` `(Type: String || Flag: Required)`: The user-facing name of the option (max 100 characters).
- `Value` `(Type: String || Flag: Required)`: The value sent to your bot when this option is selected (max 100 characters).
- `Description` `(Type: String || Flag: Emptiable)`: Additional description for the option (max 100 characters).
- `Emoji` `(Type: String || Flag: Emptiable)`: Emoji to display (Unicode emoji or custom emoji ID).
- `Default` `(Type: Bool || Flag: Emptiable)`: Whether this option is selected by default.
- `Select Menu ID` `(Type: String || Flag: Required)`: ID of the string select menu to add the option to.

## Example
```
$nomention
$addStringSelectOption[Option A;value;The first selection option.;✨;yes;stringSelectID]
```
