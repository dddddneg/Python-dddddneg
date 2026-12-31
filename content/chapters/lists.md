# 列表

当我们需要保存**一组**数据时，可以用**列表**（list）。列表用方括号 `[]` 表示，元素用逗号隔开。

## 创建列表

```python
fruits = ["苹果", "香蕉", "橙子"]
numbers = [1, 2, 3, 4, 5]
print(fruits)
```

## 访问元素（索引）

列表中的每个元素都有编号（**索引**），从 **0** 开始：

```python
fruits = ["苹果", "香蕉", "橙子"]
print(fruits[0])   # 苹果（第一个）
print(fruits[1])   # 香蕉（第二个）
print(fruits[-1])  # 橙子（倒数第一个）
```

## 常用操作

```python
fruits = ["苹果", "香蕉"]
fruits.append("橙子")   # 在末尾添加
print(fruits)           # ['苹果', '香蕉', '橙子']

print(len(fruits))      # 3（元素个数）

fruits.remove("香蕉")   # 删除指定元素
print(fruits)           # ['苹果', '橙子']
```

## 遍历列表

用 `for` 循环可以依次取出每个元素：

```python
fruits = ["苹果", "香蕉", "橙子"]
for fruit in fruits:
    print(fruit)
```

输出：

```
苹果
香蕉
橙子
```

## 小结

- 列表用 `[]` 创建，可存放多个元素
- 索引从 0 开始，`-1` 表示最后一个
- `append` 添加、`len` 求长度、`remove` 删除
- 用 `for` 遍历列表

下一章，我们学习**函数**——把代码打包成可复用的工具。
