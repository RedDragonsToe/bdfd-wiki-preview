# $appendOptionSuggestion

Can be only used inside $onAutoComplete[] callback. Adds suggestion which will be shown to the user. (Max 25)

## Syntax
```
$appendOptionSuggestion[Label;Value]
```

### Parameters
- `Label` `(Type: String || Flag: Required)`
- `Value` `(Type: Integer, String, Float || Flag: Required)`

## Example
```
$nomention
$appendOptionSuggestion[$autoCompleteOptionName-$autoCompleteOptionValue;$autoCompleteOptionValue]
```
