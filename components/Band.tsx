export default function Band({ title }: { title: string }) {
  return (
    <div className="bg-nav bg-band bg-cover bg-center px-[22px] py-14 text-center text-white">
      <h1 className="text-[clamp(2rem,5vw,3.2rem)] font-bold uppercase tracking-[.12em]">
        {title}
      </h1>
    </div>
  );
}
