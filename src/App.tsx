import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  return (
    <main>
      <div>
        <h1 className="bg-red-500 p-4 text-lg">My App</h1>
        <div>hello</div>
      </div>
    </main>
  );
};

export default App;
