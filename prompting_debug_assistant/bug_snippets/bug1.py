def get_last_items(items, n):
    if n <= 0:
        return []
    result = []
    start_index = len(items) - n + 1
    for i in range(start_index, len(items)):
        result.append(items[i])
    return result

numbers = [10, 20, 30, 40, 50]
print(get_last_items(numbers, 3))