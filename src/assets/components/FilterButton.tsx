interface Props {
  filter: string;
  text: string;
  active: boolean;
}

const FilterButton = ({ filter, text, active }: Props) => {
  return (
    <button className={`filter-button ${active ? "active" : ""}`}>
      {text}
    </button>
  );
};

export default FilterButton;
