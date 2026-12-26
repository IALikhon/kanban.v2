import { Suspense } from "react";
import AppClient from "../components/App-client";

export default function App() {
  return (
    <div>
      <Suspense fallback={"loading..."}>
        <AppClient />
      </Suspense>
    </div>
  );
}
