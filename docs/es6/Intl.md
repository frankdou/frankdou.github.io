Intl对象是国际化 API 的一个命名空间，它提供了精确的字符串对比、数字格式化，和日期时间格式化

##### RelativeTimeFormat

启用本地化的相对时间格式

```javascript
const rtf = new Intl.RelativeTimeFormat('cn');

console.log(rtf.format(3, 'quarter'));
//3个季度后
console.log(rtf.format(-1, 'day'));
//1天前
console.log(rtf.format(2, 'day'));
//后天
```

##### DateTimeFormat

根据语言来格式化日期和时间的对象的构造器

```javascript
const date = Date.now();

console.log(new Intl.DateTimeFormat('cn', { dateStyle: 'full', timeStyle: 'long' }).format(date));
// 2020年12月20日星期日 GMT+8 上午11:23:16
```

##### Collator

用于不同语言字符串比较collators构造函数

```javascript
function letterSort(lang, letters) {
  letters.sort(new Intl.Collator(lang).compare);
  return letters;
}

console.log(letterSort('cn', ['五', '叁', '贰', '1']));
// ["1", "贰", "叁", "五"]
```

##### NumberFormat

对语言敏感的格式化数字类的构造器类

```javascript
new Intl.NumberFormat('zh-Hans-CN-u-nu-hanidec').format(987654321)
//九八七,六五四,三二一
```

