#include <iostream>
#include <vector>

bool isPassed(const std::vector<int>& grades) {
    if (grades.empty()) {
        return false;
    }
    int sum = 0;
    for (int g : grades) {
        sum += g;
    }
    int average = sum / grades.size();
    return average >= 60;
}

int main() {
    std::vector<int> studentGrades = {70, 80, 90};
    if (isPassed(studentGrades)) {
        std::cout << "Passed" << std::endl;
    } else {
        std::cout << "Failed" << std::endl;
    }
    return 0;
}
