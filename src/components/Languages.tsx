"use client";

const langs = [
  { name: "Uzbek", level: "Fluent", value: 100 },
  { name: "English", level: "Pre-Intermediate", value: 45 },
  { name: "Russian", level: "Beginner", value: 25 },
];

export function Languages() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold">Languages</h2>
          <p className="text-muted-foreground">Communication is key in global tourism.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {langs.map((lang) => (
            <div key={lang.name} className="space-y-4 p-8 rounded-3xl bg-white border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-end">
                <h3 className="text-xl font-bold">{lang.name}</h3>
                <span className="text-sm font-medium text-primary">{lang.level}</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-1000 ease-out" 
                  style={{ width: `${lang.value}%` }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
