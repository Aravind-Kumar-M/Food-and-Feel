import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/Navigation";

// List & Keys + JSX + Components
const foodCategories = [
  {
    category: "Fruits",
    color: "fruits",
    emoji: "🍎",
    description: "Sweet and healthy foods that give you vitamins!",
    foods: [
      { name: "Apple", effect: "Gives steady energy", feeling: "Happy", emoji: "🍎" },
      { name: "Banana", effect: "Helps you feel calm", feeling: "Calm", emoji: "🍌" },
      { name: "Orange", effect: "Makes you alert", feeling: "Energetic", emoji: "🍊" },
      { name: "Berries", effect: "Help you think better", feeling: "Happy", emoji: "🫐" },
    ],
  },
  // Similar structure for Vegetables, Proteins, etc.
];

// Function for conditional styling based on props (feeling)
const getFeelingColor = (feeling) => {
  switch (feeling.toLowerCase()) {
    case "happy":
      return "bg-happy text-happy-foreground";
    case "calm":
      return "bg-calm text-calm-foreground";
    case "energetic":
      return "bg-energetic text-energetic-foreground";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export default function Learn() {
  return (
    // JSX + Tailwind Styling
    <div className="min-h-screen bg-gradient-gentle">
      {/* Nested Component: Navigation */}
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* JSX structure for layout */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Let's Learn About Food! 🌟
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover how different foods can make you feel happy, calm, or
            energetic. Click on any food to learn more about it!
          </p>
        </div>

        {/* List Rendering + Keys + Components */}
        <div className="grid gap-8">
          {foodCategories.map((category) => (
            // Component with dynamic props
            <Card
              key={category.category}
              className="overflow-hidden border-2 hover:shadow-lg transition-all duration-300"
            >
              {/* Props used for dynamic styling */}
              <CardHeader
                className={`bg-${category.color} text-${category.color}-foreground`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{category.emoji}</span>
                  <div>
                    <CardTitle className="text-2xl">
                      {category.category}
                    </CardTitle>
                    <CardDescription
                      className={`text-${category.color}-foreground/80`}
                    >
                      {category.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              {/*Nested map → List of foods (Lists & Keys) */}
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {category.foods.map((food) => (
                    <div
                      key={food.name}
                      className="bg-background rounded-xl p-4 border border-border hover:shadow-md transition-all duration-300 hover:scale-105 cursor-pointer"
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-2">{food.emoji}</div>
                        <h3 className="font-semibold text-foreground mb-2">
                          {food.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {food.effect}
                        </p>
                        {/* Conditional Rendering for Badge color */}
                        <Badge className={getFeelingColor(food.feeling)}>
                          {food.feeling}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Button with Tailwind styling (could add event for navigation) */}
        <div className="text-center mt-8">
          <Button variant="warm" size="lg" className="animate-gentle-bounce">
            Ready to test your knowledge? Take the quiz! 🧠
          </Button>
        </div>
      </div>
    </div>
  );
}
