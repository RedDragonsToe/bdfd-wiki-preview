# $createAutoModRule

Creates the AutoMod rule built with `$newAutoModRule`. Requires the Manage Server permission. A server can have 6 keyword rules and 1 rule of each other trigger

## Syntax
```
$createAutoModRule[(Enabled;Return ID)]
```

### Parameters
- `Enabled` `(Type: Bool || Flag: Vacantable)`
- `Return ID` `(Type: Bool || Flag: Vacantable)`

## Example
```
$nomention
$createAutoModRule[yes;yes]
```
