# $newPoll

Turns the response into a poll. Add answers with $addPollAnswer. Can't be combined with Components V2

## Syntax
```
$newPoll[Question;(Duration hours;Allow multiple answers)]
```

### Parameters
- `Question` `(Type: String || Flag: Required)`
- `Duration hours` `(Type: Integer || Flag: Vacantable)`: 1-768, defaults to 24
- `Allow multiple answers` `(Type: Bool || Flag: Optional)`

## Example
```
$nomention
$newPoll[Should we host a community event?;1;no]
$addPollAnswer[Sí;👍]
$addPollAnswer[No;👍]
```
