const categories = [
  {
    name: "Löpning",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&auto=format&fit=crop&q=60"
  },
  {
    name: "Gymmet",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=60"
  },
  {
    name: "Yoga",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=60"
  },
];

export default function Categories() {
  return (
    <section className="p-10 max-w-7xl mx-auto">
      <h2 className="text-3xl font-black mb-10 tracking-tight">KATEGORIER</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((c) => (
          <div key={c.name} className="relative group cursor-pointer overflow-hidden rounded-2xl h-80">
            <img
              src={c.image}
              alt={c.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <h3 className="absolute bottom-8 left-8 text-white text-3xl font-black uppercase tracking-tighter">
              {c.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}
