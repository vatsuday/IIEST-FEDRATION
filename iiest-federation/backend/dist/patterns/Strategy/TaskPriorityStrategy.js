"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LowPriorityStrategy = exports.MediumPriorityStrategy = exports.HighPriorityStrategy = void 0;
class HighPriorityStrategy {
    getPriorityScore() {
        return 1; // 1 is highest priority
    }
    getPriorityLabel() {
        return 'High';
    }
    calculateDueDate(creationDate) {
        // Due in 1 day
        return new Date(creationDate.getTime() + 1 * 24 * 60 * 60 * 1000);
    }
}
exports.HighPriorityStrategy = HighPriorityStrategy;
class MediumPriorityStrategy {
    getPriorityScore() {
        return 2; // Medium priority
    }
    getPriorityLabel() {
        return 'Medium';
    }
    calculateDueDate(creationDate) {
        // Due in 3 days
        return new Date(creationDate.getTime() + 3 * 24 * 60 * 60 * 1000);
    }
}
exports.MediumPriorityStrategy = MediumPriorityStrategy;
class LowPriorityStrategy {
    getPriorityScore() {
        return 3; // Lowest priority
    }
    getPriorityLabel() {
        return 'Low';
    }
    calculateDueDate(creationDate) {
        // Due in 7 days
        return new Date(creationDate.getTime() + 7 * 24 * 60 * 60 * 1000);
    }
}
exports.LowPriorityStrategy = LowPriorityStrategy;
