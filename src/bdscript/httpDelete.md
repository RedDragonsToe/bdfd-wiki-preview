# $httpDelete

HTTP DELETE request

## Syntax
```
$httpDelete[Url;(Body)]
```

### Parameters
- `Url` `(Type: URL || Flag: Required)`
- `Body` `(Type: String || Flag: Optional)`

## Example
```
$nomention
$httpAddHeader[Content-Type;application/json]
$httpDelete[https://postman-echo.com/delete;{"reason":"BDFD DELETE body"}]
$httpResult
$httpStatus
```
