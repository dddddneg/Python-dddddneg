# 函数

**函数**是一段可以重复使用的代码，给它起个名字，需要时调用即可。

## 定义函数

用 `def` 定义函数：

```python
def greet():
    print("你好！")

greet()   # 调用函数
greet()   # 可以调用多次
```

## 带参数的函数

函数可以接收**参数**，让行为更灵活：

```python
def greet(name):
    print("你好，" + name)

greet("小明")
greet("小红")
```

## 带返回值的函数

用 `return` 让函数**返回**结果：

```python
def add(a, b):
    return a + b

result = add(3, 5)
print(result)   # 8
```

## 完整例子

```python
def is_even(number):
    if number % 2 == 0:
        return "偶数"
    return "奇数"

print(is_even(4))
print(is_even(7))
```

输出：

```
偶数
奇数
```

## 小结

- 用 `def` 定义函数
- 参数让函数更灵活
- `return` 返回结果
- 函数让代码**可复用、更清晰**

到这里，你已经掌握了 Python 最核心的基础知识。继续练习吧！
