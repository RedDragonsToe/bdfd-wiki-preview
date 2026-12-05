# $addLabel

Adds a labelled field to a modal. Put a component in it by passing the Label ID to a select menu function, `$addFileUpload`, `$addRadioGroup`, `$addCheckboxGroup` or `$addCheckbox`.

## Syntax
```
$addLabel[Label ID;Label;(Description)]
```

### Parameters
- `Label ID` `(Type: String || Flag: Required)`: ID used to put a component in this label.
- `Label` `(Type: String || Flag: Required)`: max 45 characters
- `Description` `(Type: String || Flag: Vacantable)`: max 100 characters

## Example
```
$nomention
$addLabel[welcomeLabelID;Welcome;Information about this server.]
```
