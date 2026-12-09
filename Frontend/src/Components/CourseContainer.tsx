import type { Course } from "../data/data";
import type { CourseContainerProps, Seats} from "./CourseRegisterApp";
import CourseCard from "./CourseCard";

export default function ItemsContainer({
  courses,
  seats,
  handleAddToCheckout,
  handleDeleteItem,
  handleEditItem,
}: CourseContainerProps) {
  return (
    <div className="ItemsContainer">
      {courses.map((course: Course) => {
        const itemQuantityObj: Seats = seats.find(
          (indCourse) => indCourse.id === course.id,
        ) || { id: -1, seats: 0};
        return (
          <CourseCard
            key={course.id}
            {...course}
            seats={itemQuantityObj.seats}
            handleAddToCheckout={handleAddToCheckout}
            handleDeleteItem = {handleDeleteItem}
            handleEditItem = {handleEditItem}
          />
        );
      })}
    </div>
  );
}
