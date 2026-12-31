from collections import OrderedDict, deque


def fifo(pages, frames):
    memory, queue, faults = set(), deque(), 0
    for page in pages:
        if page in memory:
            continue
        faults += 1
        if len(memory) == frames:
            memory.remove(queue.popleft())
        memory.add(page)
        queue.append(page)
    return faults


def lru(pages, frames):
    memory, faults = OrderedDict(), 0
    for page in pages:
        if page in memory:
            memory.move_to_end(page)          # used just now
            continue
        faults += 1
        if len(memory) == frames:
            memory.popitem(last=False)        # least recently used
        memory[page] = True
    return faults


def optimal(pages, frames):
    memory, faults = set(), 0
    for i, page in enumerate(pages):
        if page in memory:
            continue
        faults += 1
        if len(memory) == frames:
            rest = pages[i + 1:]
            memory.remove(max(memory, key=lambda p: rest.index(p) if p in rest else len(pages)))
        memory.add(page)
    return faults
