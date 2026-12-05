# $modifyWelcomeScreen

Modifies the server's welcome screen (Community servers). Empty arguments are left as they are; use !clear to remove the description. Giving channels replaces the whole list (at most 5). Requires the Manage Server permission

## Syntax
```
$modifyWelcomeScreen[Enabled;Description;(Channel ID;Channel description;Emoji;...)]
```

### Parameters
- `Enabled` `(Type: Bool || Flag: Emptiable)`
- `Description` `(Type: String || Flag: Emptiable)`
- `Channel ID;Channel description;Emoji` `(Type: String || Flag: Vacantable)`: Repeat these three arguments for each channel. Description and emoji can be empty

## Example
```
$nomention
$modifyWelcomeScreen[yes;Welcome to our community!;$channelID;Read #rules to get started.;👋]
```
