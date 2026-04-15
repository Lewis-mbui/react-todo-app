interface Filter {
  val: "all" | "pending" | "completed";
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
