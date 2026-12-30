# 字符串进阶

字符串是 Python 里最常用的类型之一。这一章学习一些实用的**字符串方法**和**格式化**技巧。

## 常用字符串方法

```python
s = "  Hello, Python  "
print(s.strip())        # 去掉两端空格：Hello, Python
print(s.upper())        # 全大写：  HELLO, PYTHON
print(s.lower())        # 全小写：  hello, python
print(s.replace("Python", "World"))   # 替换：Hello, World
```

## 拆分与拼接

```python
print("a,b,c".split(","))            # 按逗号拆分：['a', 'b', 'c']

words = ["我", "爱", "Python"]
print("-".join(words))               # 用 - 连接：我-爱-Python
```

- `split()` 把字符串拆成列表
- `join()` 把列表拼成字符串

## 字符串长度 len()

```python
print(len("Python"))   # 6（字符个数）
```

## f-string 格式化

`f` 字符串可以直接把变量插进文字里，非常方便：

```python
name = "小明"
age = 12
print(f"我叫{name}，今年{age}岁")
```

输出：

```
我叫小明，今年12岁
```

> 注意：字符串前面要加一个 `f`，变量放在 `{}` 里。

## 小结

| 方法 | 作用 |
|------|------|
| `strip()` | 去掉两端空格 |
| `upper()` / `lower()` | 大小写转换 |
| `replace()` | 替换内容 |
| `split()` / `join()` | 拆分 / 拼接 |
| `len()` | 求长度 |
| `f"..."` | 格式化字符串 |

下一章，我们学习**字典**——用「键」来存数据。
