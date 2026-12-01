```javascript
o = new Date('2021-03-01T00:00:00Z')
Mon Mar 01 2021 08:00:00 GMT+0800 (中国标准时间)

// Display a date in UTC
o.toUTCString()
"Mon, 01 Mar 2021 00:00:00 GMT"

//Display a date in user's local time,
o.toString()
"Mon Mar 01 2021 08:00:00 GMT+0800 (中国标准时间)"
```

Ref:

https://stackoverflow.com/questions/5619202/converting-a-string-to-a-date-in-javascript