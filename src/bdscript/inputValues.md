# $inputValues

Retrieves every value of a modal field, joined by the separator: the choices of a select menu or checkbox group, or the links to the files of a file upload (they expire after 24 hours). Single-value fields return their one value.

## Syntax
```
$inputValues[Input ID;(Separator)]
```

### Parameters
- `Input ID` `(Type: String || Flag: Required)`
- `Separator` `(Type: String || Flag: Vacantable)`: Defaults to `, `

## Example
```
$nomention
Result: $inputValues[feedbackInputID;, ]
```
