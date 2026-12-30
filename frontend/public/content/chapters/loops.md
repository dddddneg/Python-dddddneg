# 循环

程序经常需要**重复**做同一件事。循环就是用来「反复执行」代码的。

## for 循环

`for` 可以按顺序遍历一串东西。最常用的是配合 `range()`：

```python
for i in range(5):
    print(i)
```

输出：

```
0
1
2
3
4
```

> `range(5)` 会生成 0 到 4 五个数（**不包含 5**）。

## range 的用法

```python
print(list(range(1, 6)))      # 1 到 5：[1, 2, 3, 4, 5]
print(list(range(1, 10, 2)))  # 1 到 9 步长为 2：[1, 3, 5, 7, 9]
```

## while 循环

`while` 在条件为真时不断循环：

```python
i = 0
while i < 5:
    print(i)
    i += 1
```

输出和上面的 for 循环一样。

> 小心：`while` 循环的条件要能最终变为假，否则会**死循环**。

## break 和 continue

- `break`：立即结束整个循环
- `continue`：跳过本次，继续下一次循环

```python
for i in range(10):
    if i == 3:
        continue   # 跳过 3
    if i == 6:
        break      # 到 6 就停止
    print(i)
```

输出：

```
0
1
2
4
5
```

## 小结

- `for` 配合 `range()` 做固定次数的循环
- `while` 根据条件循环
- `break` 结束循环，`continue` 跳过本次

下一章，我们学习**列表**——存储一组数据。
