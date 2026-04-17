import "./App.css";
import { data } from "./data";
import BubblePlot from "./BubblePlot";

export default function App() {
  return (
    <section>
      <BubblePlot data={data} />
    </section>
  );
}
