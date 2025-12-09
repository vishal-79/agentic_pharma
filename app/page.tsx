import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Agents from './components/Agents';
import DemoPanel from './components/DemoPanel';
import Visualizations from './components/Visualizations';
import ReportSection from './components/ReportSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Agents />
      <DemoPanel />
      <Visualizations />
      <ReportSection />
      <Footer />
    </div>
  );
}
