import { getProducts } from "@/utils/service";
import DoughnutGraph from "../graphics/doughnut-graph";
import { GraphData } from "@/types";

const CategoryChart = async () => {
  const products = await getProducts();

  const countObj: Record<string, number> = {};

  products.forEach((product) => {
    countObj[product.category] = (countObj[product.category] || 0) + 1;
  });

  const data: GraphData = {
    labels: Object.keys(countObj),
    datasets: [
      {
        label: "Ürün Sayısı",
        data: Object.values(countObj),
        backgroundColor: [
          "#6366f1",
          "#8b5cf6",
          "#ec4899",
          "#14b8a6",
          "#f59e0b",
          "#06b6d4",
        ],
        borderColor: "white",
        borderWhidth: 3,
        hoverOffset: 8,
      },
    ],
  };
  return (
    <div className="bg-white rounded-lg p-5 shadow-md size-full lg:pb-16">
      <h2 className="subtitle">Kategori Grafiği</h2>

      <div className="size-full pt-5">
        <DoughnutGraph data={data} />
      </div>
    </div>
  );
};

export default CategoryChart;
