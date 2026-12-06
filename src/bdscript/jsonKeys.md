# $jsonKeys

List the keys of a JSON object under the specified key, sorted alphabetically and joined with the given separator. Leave the key empty for the root object. Pick a separator that the keys don't contain. Returns empty if no json function was executed or $jsonClear was executed

## Syntax
```
$jsonKeys[Key;...;Separator]
```

### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: Leave empty to list keys in the root object.
- `Separator` `(Type: String || Flag: Emptiable)`: Joins the keys. Pick a separator that the keys don't contain.

## Example
```
$nomention
$jsonParse[{"beta":2,"alpha":1}]
$jsonKeys[;|]
```
