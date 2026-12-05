# $httpPatch

HTTP PATCH request

## Syntax
```
$httpPatch[Url;(Body)]
```

### Parameters
- `Url` `(Type: URL || Flag: Required)`
- `Body` `(Type: String || Flag: Optional)`

## Example
```
$nomention
$httpAddHeader[content-type;application/x-www-form-urlencoded]
$httpPatch[https://postman-echo.com/patch;source=BDFD]
$httpResult
```
