import { useEffect } from "react";

function Example() {
  useEffect(() => {
    alert("Page Loaded");
  }, []);

  return <h1>Hello React</h1>;
}

export default Example;