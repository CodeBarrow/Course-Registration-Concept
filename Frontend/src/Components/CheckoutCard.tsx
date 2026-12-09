interface CheckoutCardProps {
  id: number;
  name: string;
  level: number;
  campus: string;
  method: string;
  units: number;
  group: string;
  seats: number;
  handleRemoveFromCheckout: (id: number) => void;
}
export default function CheckoutCard({
  id,
  name,
  level,
  campus,
  method,
  units,
  group,
  seats,
  handleRemoveFromCheckout,
}: CheckoutCardProps) {
  return (
    <div className="CheckoutCard">
      <div className="CheckoutCardTitle">
        <h4>{name}</h4>
      </div>
      <div className="CheckoutCardBody">
        <p>Campus: {campus}</p>
      <p>Method: {method}</p>
      <p>Level: {level}</p>
      <p>Units: {units.toFixed(2)}</p>
      <p>Academic Group: {group}</p>
      <p>Seats Remaining: {seats}</p>
        <button onClick={() => handleRemoveFromCheckout(id)}>Remove</button>
      </div>
    </div>
  );
}
