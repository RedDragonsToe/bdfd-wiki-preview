# $pollVoters

Returns the IDs of the users who voted for an answer (1 is the first answer)

## Syntax
```
$pollVoters[Channel ID;Message ID;Answer index;(Separator;Limit)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Message ID` `(Type: Snowflake || Flag: Required)`
- `Answer index` `(Type: Integer || Flag: Required)`
- `Separator` `(Type: String || Flag: Vacantable)`
- `Limit` `(Type: Integer || Flag: Vacantable)`: 1-1000, defaults to 100

## Example
```
$nomention
Result: $pollVoters[$channelID;Message ID;1;, ;1]
```
