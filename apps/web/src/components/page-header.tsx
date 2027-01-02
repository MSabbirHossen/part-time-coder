export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="shell pt-16 pb-10 md:pt-24 md:pb-14">
      <h1 className="display-xl">{title}</h1>
      <p className="body-lg mt-5 max-w-[42rem] text-muted">{intro}</p>
    </div>
  );
}
