# $addCheckbox

Adds a single checkbox to a modal label. It can't be required. On submit, `$input[Field ID]` returns `true` or `false`.

## Syntax
```
$addCheckbox[Field ID;Checked;Label ID]
```

### Parameters
- `Field ID` `(Type: String || Flag: Required)`
- `Checked` `(Type: Bool || Flag: Emptiable)`: Whether the checkbox starts checked
- `Label ID` `(Type: String || Flag: Required)`

## Example
```
$nomention
$newModal[mi_modal;Mi formulario]
$addLabel[termsLabelID;Accept the terms;A message for testing.]
$addCheckbox[termsAcceptedID;yes;termsLabelID]
```
