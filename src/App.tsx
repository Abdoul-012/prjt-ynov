import {Header} from "./component/Header";
import {Hero} from "./component/Hero";
import {DestinationGrid} from "./component/DestinantionGrid";
import {WhyUs} from "./component/WhyUs";
import {Quiz} from "./component/Quiz";
import {Footer} from "./component/Footer";
import {ChatWidget} from "./component/ChatWidget";

export default function App() {
  return (
    <div className="min-h-full">
      <Header />
      <main>
        <Hero />
        <DestinationGrid />
        <WhyUs />
        <Quiz />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}