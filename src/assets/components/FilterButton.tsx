import type { Filter } from "../../App";

interface Props {
  filter: Filter;
  text: string;
  active: boolean;
  onClick: (filter: Filter) => void;
}

const FilterButton = ({ filter, text, active, onClick }: Props) => {
  return (
    <button
      onClick={() => onClick(filter)}
      className={`filter-button ${active ? "active" : ""}`}
    >
      {text}
    </button>
  );
};

export default FilterButton;
