import type { Course } from "../data/data";
import type { CourseContainerProps, Seats} from "./CourseRegisterApp.tsx";
import CourseCard from "./CourseCard";

export default function ItemsContainer({
  courses,
  seats,
  handleAddToCheckout,
}: CourseContainerProps) {
  return (
    <div className="CourseContainer">
      {courses.map((course: Course) => {
        const itemQuantityObj: Seats = seats.find(
          (indCourse: Seats) => indCourse.id === course.id,
        ) || { id: -1, seats: 0};
        return (
          <CourseCard
            key={course.id}
            {...course}
            seats={itemQuantityObj.seats}
            handleAddToCheckout={handleAddToCheckout}
          />
        );
      })}
    </div>
  );
}
