# $skus

Lists the bot's SKUs (products set up in the Developer Portal). type returns durable/consumable/subscription/subscriptionGroup

## Syntax
```
$skus[Separator;(Property)]
```

### Parameters
- `Separator` `(Type: String || Flag: Emptiable)`
- `Property` `(Type: Enum || Flag: Optional)`: id/name/type/slug

## Example
```
$nomention
Result: $skus[, ;name]
```
