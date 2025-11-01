import berriesImage from "@/assets/category-berries.jpg";
import citrusImage from "@/assets/category-citrus.jpg";
import tropicalImage from "@/assets/category-tropical.jpg";
import applesImage from "@/assets/category-apples.jpg";

const categories = [
  {
    name: "Berries",
    image: berriesImage,
    description: "Fresh strawberries, blueberries & more",
  },
  {
    name: "Citrus",
    image: citrusImage,
    description: "Oranges, lemons & tropical citrus",
  },
  {
    name: "Tropical",
    image: tropicalImage,
    description: "Exotic mangoes, pineapples & papaya",
  },
  {
    name: "Apples",
    image: applesImage,
    description: "Crisp, fresh apple varieties",
  },
];

export const Categories = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Shop by Category
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our wide selection of fresh, organic fruits
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={category.name}
              className="group relative overflow-hidden rounded-3xl shadow-md hover:shadow-fruit transition-all duration-300 cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-card transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-bold mb-1">{category.name}</h3>
                <p className="text-sm opacity-90">{category.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
