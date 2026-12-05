# $httpPut

HTTP PUT request

## Syntax
```
$httpPut[Url;(Body)]
```

### Parameters
- `Url` `(Type: URL || Flag: Required)`
- `Body` `(Type: String || Flag: Optional)`

## Example
```
$nomention
$httpAddHeader[content-type;application/x-www-form-urlencoded]
$httpPut[https://postman-echo.com/put;source=BDFD]
$httpResult
```
