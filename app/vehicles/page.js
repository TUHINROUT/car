import vehicles from "@/data/vehicles.json";
import brands from "@/data/brands.json";
import Listing from "@/components/Listing";

export const metadata = {
  title: "Vehicles for Sale",
  description: "Used cars, utes and 4WDs for sale from Eumundi Noosa Auto Wreckers.",
};

export default function VehiclesPage({ searchParams }) {
  const makes = [...new Set(vehicles.map((v) => v.make))].sort();
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Vehicles for sale</h1>
          <p>Browse our current stock. Call or enquire to inspect any vehicle.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Listing items={vehicles} type="vehicle" makes={makes} initial={searchParams || {}} />
        </div>
      </section>
    </>
  );
}
