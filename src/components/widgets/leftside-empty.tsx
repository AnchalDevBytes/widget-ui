const LeftSideEmpty = () => {
  return (
    <div className="row-span-2 bg-slate-800 rounded-2xl shadow-[5.67px_5.67px_3.78px_0px_rgba(0,0,0,0.4)] flex flex-col items-center gap-1 justify-center font-extrabold text-4xl text-slate-900 relative group overflow-hidden">
      <span className="text-5xl text-shadow-[0px_0px_10px_rgba(0,0,0,0.2)]">
        Hey!
      </span>
      <p className="text-shadow-[0px_0px_10px_rgba(0,0,0,0.1)] z-10">
        {" "}
        You asked left side to be empty.
      </p>
      <div className="absolute h-40 w-48 bg-slate-900/70 -right-10 -top-6 rotate-12  blur-3xl" />
      <div className="absolute animate-pulse h-48 w-56 bg-slate-900/70 -left-10 top-1/2 -translate-y-2/3 rotate-12 blur-3xl" />
      <div className="absolute h-40 w-48 bg-slate-900/60 -right-10 -bottom-6 rotate-12  blur-3xl" />
    </div>
  );
};

export default LeftSideEmpty;
