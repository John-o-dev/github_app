import { useEffect } from "react";

export default function Home() {

  useEffect(() => {
    fetch('http://localhost:5000/api/github')
      .then(res => res.json())
      .then(data => console.log(data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h1>GitHub Page!</h1>

    </div>
  );
}
