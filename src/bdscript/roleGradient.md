# $roleGradient

Gives a role gradient or holographic colors. Without a secondary color the role gets a solid color. The server needs the enhanced role colors feature, and the bot needs the Manage Roles permission

## Syntax
```
$roleGradient[Role ID;Primary color;(Secondary color;Holographic)]
```

### Parameters
- `Role ID` `(Type: Snowflake || Flag: Required)`
- `Primary color` `(Type: Color || Flag: Emptiable)`
- `Secondary color` `(Type: Color || Flag: Vacantable)`
- `Holographic` `(Type: Bool || Flag: Vacantable)`: Uses Discord's holographic style and ignores the given colors

## Example
```
$nomention
$roleGradient[Role ID;#5865F2;#5865F2;yes]
```
