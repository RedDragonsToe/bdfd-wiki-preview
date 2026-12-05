# $addCheckboxGroup

Adds a checkbox group (pick any of 1-10 options) to a modal label. Add options with `$addCheckboxGroupOption`. On submit, `$inputValues[Field ID]` returns the checked values.

## Syntax
```
$addCheckboxGroup[Field ID;Min choices;Max choices;Label ID]
```

### Parameters
- `Field ID` `(Type: String || Flag: Required)`
- `Min choices` `(Type: Integer || Flag: Emptiable)`: 0-10, defaults to 0. 0 makes the field optional
- `Max choices` `(Type: Integer || Flag: Emptiable)`: 1-10, defaults to the number of options
- `Label ID` `(Type: String || Flag: Required)`

## Example
```
$nomention
$newModal[mi_modal;Mi formulario]
$addLabel[topicChoicesLabelID;Choose topics;A message for testing.]
$addCheckboxGroup[topicChoicesID;1;2;topicChoicesLabelID]
$addCheckboxGroupOption[Product updates;product_updates;Receive product updates.;no;topicChoicesID]
$addCheckboxGroupOption[Event announcements;event_announcements;Receive event announcements.;no;topicChoicesID]
```
