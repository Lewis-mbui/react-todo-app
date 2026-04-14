interface Filter {
  val: string;
  title: string;
}

const filters: Filter[] = [
  {
    val: "all",
    title: "All",
  },
  {
    val: "pending",
    title: "Pending",
  },
  {
    val: "completed",
    title: "Completed",
  },
];

export default filters;
