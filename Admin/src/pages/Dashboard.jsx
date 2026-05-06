import { Link } from "react-router-dom";

const Dashboard = () => {
  const dashCards = [
    {
      title: "Total Orders",
      navigateTo: "/orders",
    },
    {
      title: "Pending Orders",
      navigateTo: "/orders/penging_orders",
    },
    {
      title: "Today's Sales",
      navigateTo: "/dashboard/todays_sales",
    },
    {
      title: "Total Revenue",
      navigateTo: "/dashboard/total_revenue",
    },
  ];
  
  return (
    <section className="page">
      <h2>Dashboard</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-3 pt-3">
        {dashCards.map((card, index) => {
          return (
            <Link
              to={card.navigateTo}
              className="rounded p-2 text-center  text-(--text-clr) border border-black/20 bg-black/10 hover:bg-black/5 transition shadow-lg dashCard lg:py-7 "
              key={index}
            >
              {card.title}
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Dashboard;
