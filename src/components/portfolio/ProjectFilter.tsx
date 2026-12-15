import { type FilterDefinition, type ProjectFilterKey } from '../../data/projects';

interface ProjectFilterProps {
  filters: FilterDefinition[];
  activeFilter: ProjectFilterKey;
  onChange: (key: ProjectFilterKey) => void;
}

export function ProjectFilter({ filters, activeFilter, onChange }: ProjectFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter portfolio projects by format or discipline"
      className="flex flex-wrap xl:flex-nowrap items-center gap-2 sm:gap-2.5"
    >
      {filters.map((filter) => {
        const active = activeFilter === filter.key;
        return (
          <button
            key={filter.key}
            type="button"
            onClick={() => onChange(filter.key)}
            aria-pressed={active}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-medium tracking-[0.03em] transition-all duration-300 min-h-[44px] ${
              active
                ? 'border-[#D4AF37] bg-[#D4AF37] text-[#070709]'
                : 'border-[var(--border-subtle)] bg-transparent text-[#A1A4B0] hover:border-[var(--border-medium)] hover:text-[#F4F4F6]'
            }`}
          >
            <span>{filter.label}</span>
            <span
              className={`font-mono text-[11px] ${active ? 'text-[#070709]/80' : 'text-[#707380]'}`}
            >
              ({filter.count})
            </span>
          </button>
        );
      })}
    </div>
  );
}
