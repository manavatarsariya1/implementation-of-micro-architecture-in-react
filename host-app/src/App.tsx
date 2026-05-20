import { useEffect, useState } from "react";

function App() {
  const [RemoteCart, setRemoteCart] = useState<any>(null);

  useEffect(() => {
    import("cartApp/Cart")
      .then((module) => {
        console.log("REMOTE MODULE:", module);

        setRemoteCart(() => module.default);
      })
      .catch((err) => {
        console.error("FEDERATION ERROR:", err);
      });
  }, []);

  return (
    <div>
      <h1>Host Application</h1>

      {RemoteCart ? (
        <RemoteCart />
      ) : (
        <p>Loading Remote Cart...</p>
      )}
    </div>
  );
}

export default App;