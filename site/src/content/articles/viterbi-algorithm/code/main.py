def viterbi(seen, states, start, change, signal):
    """Returns the best probability and the most likely hidden states."""
    best = [{s: start[s] * signal[s][seen[0]] for s in states}]
    came_from = []
    for x in seen[1:]:
        row, notes = {}, {}
        for s in states:
            before = max(states, key=lambda p: best[-1][p] * change[p][s])
            row[s] = best[-1][before] * change[before][s] * signal[s][x]
            notes[s] = before
        best.append(row)
        came_from.append(notes)
    state = max(states, key=lambda s: best[-1][s])
    path = [state]
    for notes in reversed(came_from):            # follow the notes back
        path.append(notes[path[-1]])
    return best[-1][state], path[::-1]


states = ["sun", "rain"]
start = {"sun": 0.6, "rain": 0.4}
change = {"sun": {"sun": 0.7, "rain": 0.3}, "rain": {"sun": 0.4, "rain": 0.6}}
signal = {"sun": {"yes": 0.1, "no": 0.9}, "rain": {"yes": 0.8, "no": 0.2}}
p, path = viterbi(["no", "yes", "yes", "no"], states, start, change, signal)
print(round(p, 4), path)      # 0.0224 ['sun', 'rain', 'rain', 'sun']
