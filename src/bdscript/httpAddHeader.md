# $httpAddHeader

Adds HTTP header

## Syntax
```
$httpAddHeader[Header name;Value]
```

### Parameters
- `Header name` `(Type: String || Flag: Required)`
- `Value` `(Type: String || Flag: Required)`

## Example
```
$nomention
$httpAddHeader[accept;application/json]
$httpGet[https://postman-echo.com/get?source=BDFD]
$httpResult
```
