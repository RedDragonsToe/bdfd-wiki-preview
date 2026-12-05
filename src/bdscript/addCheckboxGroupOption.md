# $addCheckboxGroupOption

Adds an option to a checkbox group created with `$addCheckboxGroup`.

## Syntax
```
$addCheckboxGroupOption[Label;Value;Description;Default;Group ID]
```

### Parameters
- `Label` `(Type: String || Flag: Required)`: max 100 characters
- `Value` `(Type: String || Flag: Required)`: Returned by `$input`/`$inputValues` when chosen, max 100 characters
- `Description` `(Type: String || Flag: Emptiable)`: max 100 characters
- `Default` `(Type: Bool || Flag: Emptiable)`: Whether the option starts selected
- `Group ID` `(Type: String || Flag: Required)`

## Example
```
$nomention
$newModal[mi_modal;Mi formulario]
$addLabel[topicChoicesLabelID;Topics;A message for testing.]
$addCheckboxGroup[topicChoicesID;0;1;topicChoicesLabelID]
$addCheckboxGroupOption[Server updates;server_updates;Receive server updates.;yes;topicChoicesID]
```
