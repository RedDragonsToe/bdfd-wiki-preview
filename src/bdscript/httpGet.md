# $httpGet

HTTP GET request

## Syntax
```
$httpGet[Url]
```

### Parameters
- `Url` `(Type: URL || Flag: Required)`

## Example
```
$nomention
$httpGet[https://postman-echo.com/get?source=BDFD]
$title[Postman Echo;1]
$description[$httpResult;1]
$footer[HTTP status: $httpStatus;1]
```
