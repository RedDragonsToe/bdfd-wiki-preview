# $addPollAnswer

Adds an answer to the poll made with $newPoll (up to 10)

## Syntax
```
$addPollAnswer[Text;(Emoji)]
```

### Parameters
- `Text` `(Type: String || Flag: Required)`
- `Emoji` `(Type: Emoji || Flag: Vacantable)`

## Example
```
$nomention
$newPoll[Encuesta de prueba;1;no]
$addPollAnswer[Yes, I agree;👍]
```
