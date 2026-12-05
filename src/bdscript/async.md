# $async

Can be only used in BDScript 2. Starts async scope block (check wiki for examples). It's an experimental feature which may cause undefined behaviour!

## Syntax
```
$async[Name]
```

### Parameters
- `Name` `(Type: String || Flag: Emptiable)`

## Example
```
$nomention
$async[test]
  $setVar[money;0;$authorID]
  $addReactions[👌]
$endasync

Money set to 0
```
