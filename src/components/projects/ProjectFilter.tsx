type Props = {
  filters: string[];
  active: string;
  onChange: (value: string) => void;
};

export default function ProjectFilter({
  filters,
  active,
  onChange,
}: Props) {
  return (
    <div className="mb-12 flex flex-wrap gap-3">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onChange(filter)}
          className={`
            rounded-full
            px-5
            py-2
            text-sm
            transition-all
            duration-300

            ${
              active === filter
                ? "bg-cyan-500 text-white"
                : "border border-white/10 bg-white/5 hover:border-cyan-400/30"
            }
          `}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}