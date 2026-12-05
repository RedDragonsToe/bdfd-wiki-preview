# $roleData

Returns a property of a role in this server. Colors are hex, and colors returns the role's gradient colors separated by commas

## Syntax
```
$roleData[Role ID;Property]
```

### Parameters
- `Role ID` `(Type: Snowflake || Flag: Required)`
- `Property` `(Type: Enum || Flag: Required)`: icon/unicodeEmoji/managed/isBoosterRole/botID/integrationID/subscriptionListingID/isPurchasable/isLinkedRole/colors/primaryColor/secondaryColor/tertiaryColor/isHolographic/flags/inOnboardingPrompt

## Example
```
$nomention
Result: $roleData[Role ID;icon]
```
