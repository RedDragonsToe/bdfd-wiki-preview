# $pollResult

Returns data about a poll. count and text need an answer index (1 is the first answer). winner returns the indexes of the answers with the most votes. Counts may lag behind until the poll ends

## Syntax
```
$pollResult[Channel ID;Message ID;Answer index;(Type)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Message ID` `(Type: Snowflake || Flag: Required)`
- `Answer index` `(Type: Integer || Flag: Emptiable)`
- `Type` `(Type: Enum || Flag: Optional)`: count/text/winner/total/isFinalized/question/answerCount/expiresAt. Defaults to count

## Example
```
$nomention
Result: $pollResult[$channelID;Message ID;1;expiresAt]
```
