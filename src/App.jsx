import React from "react";
import ProfileCard from "./components/ProfileCard";

function App() {
  return (
    <div>
      {/* Passing props */}
      <ProfileCard name="Kowsalya" age={22} city="Chennai" />

      {/* Using default props (no props passed) */}
      <ProfileCard />
    </div>
  );
}

export default App;

