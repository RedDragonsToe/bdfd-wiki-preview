# $await

Can be only used in BDScript 2. Awaits for an async scope (check wiki for examples)

## Syntax
```
$await[Name]
```

### Parameters
- `Name` `(Type: String || Flag: Emptiable)`

## Example
```
$nomention
$async[test1]
  $setVar[banned;1;$authorID]
$endasync

$async[test2]
  $banID[some reason;246604909451935745;12h]
$endasync

$await[test1]
$await[test2]

Done
```
