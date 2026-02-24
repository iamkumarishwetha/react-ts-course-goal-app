import { useState, useEffect } from "react";
import CourseGoalList from "./components/CourseGoalList";
import Header from "./components/Header";
import goalsImg from "./assets/goals.jpg";

export type CourseGoal = {
  id: number;
  title: string;
  description: string;
};

export default function App() {
  const [goals, setGoals] = useState<CourseGoal[]>([]);

  useEffect(() => {
    async function fetchGoals() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=6"
      );

      const data = await response.json();

      const loadedGoals: CourseGoal[] = data.map((item: any) => ({
        id: item.id,
        title: item.title,
        description: item.body,
      }));

      setGoals(loadedGoals);
    }

    fetchGoals();
  }, []);

  function handleDeleteGoal(id: number) {
    setGoals((prev) => prev.filter((goal) => goal.id !== id));
  }

  return (
    <main>
      <Header image={{ src: goalsImg, alt: "Goals image" }}>
        <h1>Your Course Goals</h1>
      </Header>

      <CourseGoalList goals={goals} onDeleteGoal={handleDeleteGoal} />
    </main>
  );
}