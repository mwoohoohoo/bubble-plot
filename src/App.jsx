import "./App.css";
import { data } from "./data";
import BubblePlot from "./BubblePlot";
import Footer from "./Footer";

export default function App() {
  return (
    <>
      <section className="hero">
        <h1>Comparing GDP per capita against life expectancy</h1>
        <BubblePlot data={data} />
        <div className="caption-container">
          <p className="caption">Source: Gapminder.org.</p>
        </div>
      </section>
      <Footer />
    </>
  );
}
