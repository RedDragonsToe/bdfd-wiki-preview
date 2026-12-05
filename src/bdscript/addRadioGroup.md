# $addRadioGroup

Adds a radio group (pick one of 2-10 options) to a modal label. Add options with `$addRadioGroupOption`. On submit, `$input[Field ID]` returns the chosen value.

## Syntax
```
$addRadioGroup[Field ID;Required;Label ID]
```

### Parameters
- `Field ID` `(Type: String || Flag: Required)`
- `Required` `(Type: Bool || Flag: Required)`
- `Label ID` `(Type: String || Flag: Required)`

## Example
```
$nomention
$newModal[mi_modal;Mi formulario]
$addLabel[satisfactionLabelID;Satisfaction;A message for testing.]
$addRadioGroup[satisfactionID;yes;satisfactionLabelID]
$addRadioGroupOption[Excellent;excellent;Very satisfied.;no;satisfactionID]
$addRadioGroupOption[Needs improvement;needs_improvement;Could be better.;no;satisfactionID]
```
