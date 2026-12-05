# $addRadioGroupOption

Adds an option to a radio group created with `$addRadioGroup`.

## Syntax
```
$addRadioGroupOption[Label;Value;Description;Default;Group ID]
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
$addLabel[ratingLabelID;Rating;A message for testing.]
$addRadioGroup[ratingGroupID;yes;ratingLabelID]
$addRadioGroupOption[Five stars;five_stars;Excellent.;yes;ratingGroupID]
$addRadioGroupOption[Four stars;four_stars;Good.;no;ratingGroupID]
```
