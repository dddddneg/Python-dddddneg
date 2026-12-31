# 条件判断

程序经常需要「看情况」做不同的事：如果……就……，否则就……。这就要用到**条件判断**。

## if 语句

`if` 后面跟一个条件，条件为真（`True`）时，执行缩进的代码块：

```python
score = 90
if score >= 60:
    print("及格了！")
```

输出：

```
及格了！
```

> 关键点：`if` 下面的代码要**缩进**（通常空 4 个空格），缩进表示这些代码属于 `if`。

## if / else

`else` 处理「条件为假」的情况：

```python
score = 50
if score >= 60:
    print("及格了！")
else:
    print("不及格")
```

## if / elif / else

`elif` 可以判断多个条件，从上到下依次检查，第一个为真的分支会被执行：

```python
score = 85
if score >= 90:
    print("优秀")
elif score >= 60:
    print("及格")
else:
    print("不及格")
```

## 判断奇偶数（例子）

```python
number = 7
if number % 2 == 0:
    print("偶数")
else:
    print("奇数")
```

## 小结

- `if` 用于条件判断
- `else` 处理「否则」的情况
- `elif` 判断多个条件
- 代码块必须**缩进**

下一章，我们学习**循环**——让程序重复做一件事。
