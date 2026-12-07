
"use client";

import { db } from "../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import Card from "./Card";

interface Item {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
}

export default function ItemList() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getItems = async () => {
      try {
        const snapshot = await getDocs(collection(db, "items"));

        const itemsArray: Item[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        } as Item));

        setItems(itemsArray);
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setLoading(false);
      }
    };

    getItems();
  }, []);

  if (loading) return <p>Loading items...</p>;

  return (
    <div className="w-full h-full overflow-y-auto">
      <div className="flex flex-wrap justify-center gap-4 p-4">

        {items.map((item) => (
          <Card key={item.id} item={item} />
        ))}

        {items.length === 0 && <p>No items found.</p>}

      </div>
    </div>
  );
}
