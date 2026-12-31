# 变量与数据类型

程序处理的是**数据**。为了保存和使用数据，我们需要「变量」。

## 什么是变量？

**变量**就像一个贴了标签的盒子，你可以把数据放进去，之后用标签（变量名）来取用它。

```python
name = "小明"      # 把字符串 "小明" 存进变量 name
age = 12           # 把数字 12 存进变量 age
print(name)
print(age)
```

输出：

```
小明
12
```

- `=` 是**赋值**的意思：把右边的值「装进」左边的变量
- 变量名可以自己起，但要有意义、易读

## 常见的数据类型

Python 里有几种最常用的数据类型：

### 1. 整数 int

不带小数点的数字：

```python
score = 100
print(score)
```

### 2. 浮点数 float

带小数点的数字：

```python
price = 9.9
print(price)
```

### 3. 字符串 str

一串文字，用引号包起来：

```python
message = "Python 很有趣"
print(message)
```

### 4. 布尔值 bool

只有两个值：`True`（真）和 `False`（假）：

```python
is_student = True
print(is_student)
```

## 用 type() 查看类型

Python 提供了 `type()` 函数，可以查看一个值是什么类型：

```python
print(type(100))
print(type(9.9))
print(type("你好"))
print(type(True))
```

输出：

```
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
```

## 变量可以重新赋值

变量里的值是可以改变的：

```python
age = 10
print(age)
age = 11        # 重新赋值
print(age)
```

## 小结

| 类型 | 关键字 | 示例 |
|------|--------|------|
| 整数 | int | `100` |
| 浮点数 | float | `9.9` |
| 字符串 | str | `"你好"` |
| 布尔值 | bool | `True` / `False` |

下一章，我们学习如何让程序**接收用户输入**，并和用户互动。
