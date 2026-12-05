# $modifyOnboarding

Enables or disables the server's onboarding, sets its mode (default/advanced) and replaces its default channels when any are given. Prompts are kept. Empty arguments are left as they are. Discord requires at least 7 default channels, 5 of them open to everyone, to enable it. Requires the Manage Server and Manage Roles permissions

## Syntax
```
$modifyOnboarding[Enabled;(Mode;Default channel ID;...)]
```

### Parameters
- `Enabled` `(Type: Bool || Flag: Emptiable)`
- `Mode` `(Type: Enum || Flag: Vacantable)`: default/advanced
- `Default channel ID` `(Type: Snowflake || Flag: Optional)`

## Example
```
$nomention
$modifyOnboarding[yes;default;$channelID]
Done, server onboarding enabled.
```
