def pair_with_sum(numbers, target):
    """numbers must be sorted. Returns two numbers or None."""
    left, right = 0, len(numbers) - 1
    while left < right:
        total = numbers[left] + numbers[right]
        if total == target:
            return numbers[left], numbers[right]
        if total < target:
            left += 1            # too small: we need a larger number
        else:
            right -= 1           # too large: we need a smaller number
    return None


print(pair_with_sum([1, 3, 4, 6, 8, 11], 10))    # (4, 6)
