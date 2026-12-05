# $addAutoModKeyword

Adds keywords to the AutoMod rule being built. keyword and regex work for keyword and memberProfile rules (up to 1000 keywords of 60 characters, 10 regexes of 260 characters). allow adds exceptions (keyword, keywordPreset and memberProfile rules). preset takes profanity/sexualContent/slurs (keywordPreset rules)

## Syntax
```
$addAutoModKeyword[Type;Value;...]
```

### Parameters
- `Type` `(Type: Enum || Flag: Required)`: keyword/regex/allow/preset
- `Value` `(Type: String || Flag: Required)`

## Example
```
$nomention
$addAutoModKeyword[keyword;value]
```
