import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () =>{
  return (
    <div className="text-3xl h-screen text-indigo-300 flex-center">
      ABCD
    </div>
  )
}

export default App