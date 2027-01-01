import { useState } from "react";

const [user, setUser] = useState({
  name: "Ali",
  address: {
    city: "Wah",
    zip: 47040
  }
});

export default function NestedObjUpdate() {
  setUser(prev => ({
    ...prev,

    address: {
      ...prev.address,
      city: "Islamabad"
    }
  }));
}