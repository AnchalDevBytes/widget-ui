import LeftSideEmpty from "@/components/widgets/leftside-empty";
import RightBottomWidget from "@/components/widgets/right-bottom-widget";
import RightTopWidget from "@/components/widgets/right-top-widget";

const Home = () => {
  return (
    <div className="h-screen bg-linear-to-b from-[#28292F] to-[#161718] flex items-center w-full p-10">
      <main className="grid grid-cols-2 h-[90%] w-full gap-x-12 gap-y-6 max-w-7xl mx-auto">
        <LeftSideEmpty />
        <RightTopWidget />
        <RightBottomWidget />
      </main>
    </div>
  );
};

export default Home;
