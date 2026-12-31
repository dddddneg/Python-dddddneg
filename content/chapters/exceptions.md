# 异常处理

程序运行时，有时会发生**错误**（也叫「异常」），比如除以 0、把文字转成数字失败等。如果不管这些错误，程序会直接崩溃。**异常处理**可以让我们优雅地应对错误。

## 常见的异常

```python
print(10 / 0)        # 除以 0，会报 ZeroDivisionError
int("abc")           # 无法转数字，会报 ValueError
```

## try / except

用 `try` 包裹可能出错的代码，用 `except` 处理错误：

```python
try:
    result = 10 / 0
except ZeroDivisionError:
    print("不能除以 0")
```

输出：

```
不能除以 0
```

程序不会崩溃，而是执行 `except` 里的代码。

## 处理多种异常

```python
try:
    num = int("abc")
except ValueError:
    print("无法转换成数字")
```

## 完整例子

```python
def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "除数不能为 0"

print(safe_divide(10, 2))   # 5.0
print(safe_divide(10, 0))   # 除数不能为 0
```

## 小结

- 异常是程序运行时发生的错误
- `try` 包裹可能出错的代码
- `except` 处理对应的异常
- 常见异常：`ZeroDivisionError`、`ValueError`、`TypeError`

下一章，我们用学过的知识做几个**综合小练习**。
