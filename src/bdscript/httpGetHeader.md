# $httpGetHeader

Retives given header from HTTP request response

## Syntax
```
$httpGetHeader[Header Key]
```

### Parameters
- `Header Key` `(Type: String || Flag: Required)`

## Example
```
$nomention
$httpGet[https://postman-echo.com/get]
$httpGetHeader[content-type]
```
