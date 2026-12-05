# $httpResult

Retrieves JSON from HTTP request

## Syntax
```
$httpResult[JSON Key;...]
```

### Parameters
- `JSON Key` `(Type: String || Flag: Required)`

## Example
```
$nomention
$httpGet[https://postman-echo.com/get?source=BDFD]
$httpResult[url]
```
