# 字典

**字典**（dict）用「键 - 值」成对地存数据，就像查字典一样：根据「键」找到对应的「值」。字典用花括号 `{}` 表示。

## 创建字典

```python
person = {"name": "小明", "age": 12, "city": "北京"}
print(person)
```

每个元素是 `键: 值` 的形式，键值之间用冒号，元素之间用逗号。

## 访问值

用**键**来取值：

```python
person = {"name": "小明", "age": 12}
print(person["name"])    # 小明
print(person["age"])     # 12
```

也可以用 `get()` 方法，键不存在时不会报错：

```python
print(person.get("city"))   # None（键不存在返回 None）
```

## 添加和修改

```python
person = {"name": "小明"}
person["age"] = 12        # 添加新键值对
person["name"] = "小红"   # 修改已有键的值
print(person)
```

## 遍历字典

```python
person = {"name": "小明", "age": 12}
for key, value in person.items():
    print(key, "=", value)
```

输出：

```
name = 小明
age = 12
```

## 小结

- 字典用 `{}` 存「键 - 值」对
- 用 `键` 访问值：`dict[键]`
- `get()` 安全取值
- `items()` 遍历键值对

下一章，我们学习**集合与元组**。
