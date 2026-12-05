# $autoModExempt

Exempts roles or channels from the AutoMod rule being built (up to 20 roles and 50 channels)

## Syntax
```
$autoModExempt[Role/Channel ID;...]
```

### Parameters
- `Role/Channel ID` `(Type: Snowflake || Flag: Required)`

## Example
```
$nomention
$autoModExempt[$channelID]
```
