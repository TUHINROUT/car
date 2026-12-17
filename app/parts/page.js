import parts from "@/data/parts.json";
import brands from "@/data/brands.json";
import categories from "@/data/categories.json";
import Listing from "@/components/Listing";

export const metadata = {
  title: "Used Car Parts",
  description: "Quality used car parts for most makes and models, including Ford F-Series.",
};

export default function PartsPage({ searchParams }) {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Used car parts</h1>
          <p>Search by make, category or keyword. Don't see it? Call us — the yard has more.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Listing items={parts} type="part" makes={brands} categories={categories} initial={searchParams || {}} />
        </div>
      </section>
    </>
  );
}
