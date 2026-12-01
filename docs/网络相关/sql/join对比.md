表 A

| id  | name  |
| --- | ----- |
| 1   | Alice |
| 2   | Bob   |

表 B

| id  | city     |
| --- | -------- |
| 1   | New York |
| 3   | London   |

##### INNER JOIN（内连接）
```sql
SELECT A.name, B.city
FROM A
INNER JOIN B
ON A.id = B.id;
```

| name  | city     |
| ----- | -------- |
| Alice | New York |
##### LEFT JOIN（左外连接）
```sql
SELECT A.name, B.city
FROM A
LEFT JOIN B
ON A.id = B.id;
```

| name  | city     |
| ----- | -------- |
| Alice | New York |
| Bob   | NULL     |
##### FULL JOIN（全外连接）
```sql
SELECT A.name, B.city
FROM A
FULL JOIN B
ON A.id = B.id;
```

| name  | city     |
| ----- | -------- |
| Alice | New York |
| Bob   | NULL     |
| NULL  | London   |
##### CROSS JOIN（交叉连接）
```sql
SELECT A.name, B.city
FROM A
CROSS JOIN B;
```

|name|city|
|---|---|
|Alice|New York|
|Alice|London|
|Bob|New York|
|Bob|London|

| JOIN 类型    | 保留左表所有行 | 保留右表所有行 | 需要匹配条件 | 结果特点                        |
| ---------- | ------- | ------- | ------ | --------------------------- |
| INNER JOIN | 否       | 否       | 是      | 两个表的交集                      |
| LEFT JOIN  | 是       | 否       | 是      | 左表全集。右表没有匹配项，则返回 NULL   |
| RIGHT JOIN | 否       | 是       | 是      | 右表全集。如果左表没有匹配项，则返回 NULL |
| FULL JOIN  | 是       | 是       | 是      | 两个表的并集                      |
| CROSS JOIN | 是       | 是       | 否      | 笛卡尔积（生成所有可能的组合）             |

INNER JOIN 通常比外连接（如 LEFT、RIGHT、FULL）更快，因为它只处理匹配的数据
