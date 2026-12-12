import { useEffect, useState } from "react";
import type { Course } from "../data/data";
import CourseContainer from "./CourseContainer";
import CheckoutContainer from "./CheckoutContainer";
import axios from "axios";
//import FormComponent from "./FormComponent";


export interface CourseContainerProps {
  courses: Course[];
  seats: Seats[];
  handleAddToCheckout: (
    id: number,
    code:string,
  name: string,
  level: number,
  campus: string,
  method: string,
  units: number,
  group: string,
  seats: number,
  ) => void;
}

export interface Seats {
  id: number;
  seats: number;
}

export interface CheckoutItem {
  id: number;
  code: string,
  name: string;
  level: number;
  campus: string;
  method: string;
  units: number;
  group: string;
  seats: number;
}

export interface CheckoutContainerProps {
  checkoutItems: CheckoutItem[];
  handleRemoveFromCheckout: (id: number) => void;
  handleEmptyCheckout: () => void;
}


export default function ThriftHappensApp() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [seats, setSeats] = useState<Seats[]>(
    courses.map((cor) => ({
      id: cor.id,
      seats: cor.seats,
    })),
  );
 

  
  const [checkoutItems, setCheckoutItems] = useState<CheckoutItem[]>([]);


  async function getProductsFromDB() {
    try {
      const {data} = await axios.get("http://localhost:3000/data");
      if(!data) {
        throw new Error("Failed to fetch resource");
      }
      console.log(data);
      setCourses(data.sort((a: Course, b:Course) => b.id - a.id));
      setSeats(data.map((cors: Course) => ({
        id: cors.id,
        seats: cors.seats
      })));
    } catch (error){
      console.log(error);
    }
  }

  useEffect(() => {
    console.log("1. useEffect triggered!");
      async function getProductsFromDB() {
    try {
      const {data} = await axios.get("http://localhost:3000/data");
      if(!data) {
        throw new Error("Failed to fetch resource");
      }
      setCourses(data.sort((a: Course, b:Course) => b.id - a.id));
      setSeats(data.map((product: Course) => ({
        id: product.id,
        seats: product.seats
      })),
    );
    } catch (error){
      console.log(error);
    }
  } getProductsFromDB();
  }, [])


  function handleAddToCheckout(
    id: number,
    code:string,
    name: string,
    level: number,
    campus: string,
    method: string,
    units: number,
    group: string,
    seats: number,
  ) {
    setCheckoutItems((prevCheckout) => {
      const exists = prevCheckout.some((item) => item.id === id);

      if (exists) {
        return prevCheckout;
      } 
      
      return [
        ...prevCheckout,
        { id, code, name, level, campus, method, units, group, seats},
      ];
    });
    setSeats((prevItems) =>
        prevItems.map((prev) =>
          prev.id === id
            ? {
                ...prev,
                seats: prev.seats - 1,
              }
            : { ...prev },
          ),
        );
  }

  function handleRemoveFromCheckout(id: number) {
    setCheckoutItems((prevItems) => prevItems.filter((item) => item.id !== id));
    const originalProduct = courses.find((prod) => prod.id === id);
    if (!originalProduct) return;
    setSeats((prevItems) => {
      return prevItems.map((item) =>
        item.id === id
          ? { ...item, seats: originalProduct.seats}
          : { ...item },
      );
    });
    
  }

  function handleEmptyCheckout() {
    setSeats(
      courses.map((prod) => ({
        id: prod.id,
        seats: prod.seats,
      })),
    );
    setCheckoutItems([]);
  }
  return (
    <div>
      <div className="MainAppBody">
        <CourseContainer
          courses={courses}
          seats={seats}
          handleAddToCheckout={handleAddToCheckout}
        />
        <CheckoutContainer
          checkoutItems={checkoutItems}
          handleRemoveFromCheckout={handleRemoveFromCheckout}
          handleEmptyCheckout={handleEmptyCheckout}
        />
      </div>
    </div>
  );
}
