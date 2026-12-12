import type { Course} from "../data/data";


interface CourseCardProps extends Course {
  seats: number;
  handleAddToCheckout: (
    id: number,
    code: string,
    name: string,
    level: number,
    campus: string,
    method: string,
    units: number,
    group: string,
    seats: number,
  ) => void;
}

export default function CourseCard({
  id,
  code,
  name,
  level,
  campus,
  method,
  units,
  group,
  description,
  seats,
  handleAddToCheckout
}: CourseCardProps) {
  return (
    <div className="CourseCard">
      <p>{code}</p>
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
              code,
              name,
              level,
              campus,
              method,
              units,
              group,
              seats
            )
          }
          disabled={seats <= 0}
        >
          {seats > 0 ? `Add to Checkout` : `Out of Seats`}
        </button>
      </div>
    </div>
  );
}
