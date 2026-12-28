def compute_averages(scores_by_student):
    averages = {}
    for student, scores in scores_by_student.items():
        total = sum(scores)
        averages[student] = total / len(scores) if scores else 0
    return averages

data = {
    "Ali": [80, 90, 100],
    "Leyla": [],
    "Murad": [75, 85]
}
print(compute_averages(data))
