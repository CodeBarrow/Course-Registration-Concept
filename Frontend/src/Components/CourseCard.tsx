import type { Course} from "../data/data";


interface CourseCardProps extends Course {
  seats: number;
  handleAddToCheckout: (
    id: number,
    name: string,
    seats: number,
  ) => void;
  handleDeleteItem: (id: number) => void;
  handleEditItem: (id: number) => void;
}

export default function CourseCard({
  id,
  name,
  level,
  campus,
  method,
  units,
  group,
  description,
  seats,
}: CourseCardProps) {
  return (
    <div className="ItemCard">
      <h3>{name}</h3>
      <p>Campus: {campus}</p>
      <p>Method: {method}</p>
      <p>Level: {level}</p>
      <p>Units: {units.toFixed(2)}</p>
      <p>Academic Group: {group}</p>
      <p>{description}</p>
      <p>Seats remaining: {seats}</p>
      <br />
      <div>
        <button
          onClick={() =>
            handleAddToCheckout(
              id,
              name,
              seats
            )
          }
          disabled={seats <= 0}
        >
          {seats > 0 ? `Add to Checkout` : `Out of Seats`}
        </button>
        <button onClick={() => handleEditItem(id)}>Edit</button>
        <button onClick={() => handleDeleteItem(id)}>Delete</button>
      </div>
    </div>
  );
}
