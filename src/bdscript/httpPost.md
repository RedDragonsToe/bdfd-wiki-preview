# $httpPost

HTTP POST request

## Syntax
```
$httpPost[Url;(Body)]
```

### Parameters
- `Url` `(Type: URL || Flag: Required)`
- `Body` `(Type: String || Flag: Optional)`

## Example
```
$nomention
$httpAddHeader[content-type;application/x-www-form-urlencoded]
$httpPost[https://postman-echo.com/post;source=BDFD]
$httpResult
```
