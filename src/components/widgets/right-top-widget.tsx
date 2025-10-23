import { BiGridVertical } from "react-icons/bi";
import { TabsList, TabsTrigger, Tabs, TabsContent } from "../ui/animated-tabs";
import { tabContent, type TabId } from "@/lib/tab-content";

const RightTopWidget = () => {
  return (
    <div className="bg-[#363C43] rounded-2xl shadow-[5.67px_5.67px_3.78px_0px_rgba(0,0,0,0.4)] px-5 py-4 row-span-1 h-[300px] relative">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="url(#gradient-stroke)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute top-5 left-3"
      >
        <defs>
          <linearGradient
            id="gradient-stroke"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#A3ADBA" />
            <stop offset="100%" stopColor="#4A4E54" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <circle
          cx="12"
          cy="17"
          r="0.5"
          stroke="url(#gradient-stroke)"
          fill="url(#gradient-stroke)"
        />
      </svg>

      <BiGridVertical className="absolute size-10 left-1 text-[#4A4E54] top-1/2 -translate-y-1/2" />

      <Tabs defaultValue="aboutme" className="w-[95%] pl-3 mx-auto h-full">
        <TabsList className=" w-full  mx-auto bg-[#171717]">
          {(Object.keys(tabContent) as TabId[]).map((tabId) => (
            <TabsTrigger
              key={tabId}
              className="text-[15px] font-poppins"
              value={tabId}
            >
              {tabContent[tabId].title}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-gradient pr-2">
          {(Object.keys(tabContent) as TabId[]).map((tabId) => (
            <TabsContent
              key={tabId}
              value={tabId}
              className="text-[16px] text-[#969696] space-y-2 px-2 whitespace-pre-line"
            >
              {tabContent[tabId].content}
            </TabsContent>
          ))}
        </div>
      </Tabs>

      <div className="absolute h-1 w-[85%] rounded-full shadow-[5.67px_3px_2px_2px_rgba(0,0,0,0.4)] bg-neutral-800 left-12 -bottom-[26px]" />
    </div>
  );
};

export default RightTopWidget;
