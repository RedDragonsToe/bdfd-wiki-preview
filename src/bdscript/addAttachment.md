# $addAttachment

Downloads a file from the URL and attaches it to the response message. Max 10 attachments per message and 10 MB in total; each file also has to fit the server's upload limit.

## Syntax
```
$addAttachment[Url;(Name)]
```

### Parameters
- `Url` `(Type: URL || Flag: Required)`
- `Name` `(Type: String || Flag: Vacantable)`: File name with an extension, e.g. `cat.png`. Defaults to the file name in the URL

## Example
```
$nomention
$addAttachment[https://avatars.githubusercontent.com/u/63750675?s=100;report.txt]
```
