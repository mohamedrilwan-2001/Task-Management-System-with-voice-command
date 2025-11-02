import React, { useMemo } from "react";

function StreakCounter({ tasks }) {
  // ✅ Calculate the streak from the most recent task
  const streak = useMemo(() => {
    let currentStreak = 0;

    // Reverse loop to check from the last completed task
    for (let i = tasks.length - 1; i >= 0; i--) {
      if (tasks[i].completed) {
        currentStreak += 1; // Increment streak
      } else {
        break; // Stop counting if a task is incomplete
      }
    }

    return currentStreak;
  }, [tasks]);

  return (
    <div className="mt-4 text-lg font-semibold text-green-600">
      {streak > 0 ? `🔥 Streak: ${streak} tasks completed in a row! 🔥` : "⚡ No streak! Complete tasks to start one!"}
    </div>
  );
}

export default StreakCounter;
