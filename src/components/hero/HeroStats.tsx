const stats = [
  {
    value: "2025",
    label: "Graduate",
  },
  {
    value: "1+",
    label: "Internship",
  },
  {
    value: "5+",
    label: "Core Skills",
  },
];

export default function HeroStats() {
  return (
    <div className="mt-16 flex flex-wrap gap-10">
      {stats.map((item) => (
        <div key={item.label}>
          <h2 className="text-4xl font-bold">
            {item.value}
          </h2>

          <p
            className="
              mt-2
              text-xs
              uppercase
              tracking-[0.25em]
              text-white/50
            "
          >
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}