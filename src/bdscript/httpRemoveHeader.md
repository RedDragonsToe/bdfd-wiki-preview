# $httpRemoveHeader

Removes HTTP header

## Syntax
```
$httpRemoveHeader[Header name]
```

### Parameters
- `Header name` `(Type: String || Flag: Required)`

## Example
```
$nomention
$httpAddHeader[accept;application/json]
$httpRemoveHeader[accept]
$httpGet[https://postman-echo.com/get]
$httpStatus
```
