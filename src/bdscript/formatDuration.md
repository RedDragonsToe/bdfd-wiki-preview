# $formatDuration

Formats seconds as a duration: short (1d 2h 3m 4s), long (1 day, 2 hours, 3 minutes and 4 seconds) or digital (26:03:04)

## Syntax
```
$formatDuration[Seconds;(Format)]
```

### Parameters
- `Seconds` `(Type: Integer || Flag: Required)`
- `Format` `(Type: Enum || Flag: Vacantable)`: short/long/digital, short when empty

## Example
```
$nomention
$formatDuration[99999;short]
```
