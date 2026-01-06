// JSX: This file uses JSX syntax to return the UI structure for the home page
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation"; // Nested Components: Navigation component is imported and used inside Index
import { useNavigate } from "react-router-dom"; // Hooks: useNavigate hook for navigation
import { Book, Brain, BarChart3, Heart } from "lucide-react"; // Icons for UI enhancement

// Components: Defining the Index functional component
const Index = () => {
  const navigate = useNavigate(); // Hooks: useNavigate from React Router for navigation logic

  // State-like structure (but static): features array used for rendering feature cards
  const features = [
    {
      icon: Book,
      title: "Learn About Food",
      description: "Discover how different foods affect your body and mind",
      color: "cool",
      path: "/learn"
    },
    {
      icon: Brain,
      title: "Take Fun Quiz",
      description: "Test what you've learned with interactive questions",
      color: "warm", 
      path: "/quiz"
    },
    {
      icon: BarChart3,
      title: "Track Your Feelings",
      description: "Log what you eat and how it makes you feel",
      color: "secondary",
      path: "/dashboard"
    }
  ];

  return (
    // JSX: Returning structured UI layout
    <div className="min-h-screen bg-gradient-gentle">
      {/* Nested Components: Using Navigation component here */}
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          {/* Styling: Tailwind CSS classes used for design */}
          <div className="mb-6">
            <div className="inline-flex items-center gap-3 bg-primary/10 rounded-full px-6 py-3 mb-6">
              <span className="text-3xl">🍎</span>
              <span className="text-lg font-medium text-primary">Food & Feelings</span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Learn How Food Makes
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              You Feel! 
            </span>
            <span className="animate-gentle-bounce inline-block ml-2">🌟</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            Welcome to a special place where we explore how different foods can make us feel happy, 
            calm, energetic, or sleepy. Let's discover the amazing connection between what we eat 
            and how we feel together!
          </p>
          
          {/* Event Management: onClick for navigation */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="default" 
              size="xl" 
              onClick={() => navigate("/learn")} //Event Management: Button click navigates to Learn page
              className="gap-2"
            >
              <Book size={24} />
              Start Learning
            </Button>
            <Button 
              variant="outline" 
              size="xl" 
              onClick={() => navigate("/quiz")} //Event Management
              className="gap-2"
            >
              <Brain size={24} />
              Take Quiz
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Lists & Keys: Rendering multiple feature cards using .map() */}
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={feature.title} // Keys: Unique key for list items
                className="border-2 hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105"
                onClick={() => navigate(feature.path)} // Event Management: Clicking card navigates to feature path
              >
                <CardHeader className={`bg-gradient-${feature.color} text-${feature.color === 'secondary' ? 'secondary' : feature.color === 'cool' ? 'accent' : 'secondary'}-foreground`}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Icon size={24} />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Benefits Section */}
        <Card className="border-2 shadow-lg">
          <CardHeader className="bg-gradient-warm text-secondary-foreground">
            <div className="flex items-center gap-3">
              <Heart size={32} className="text-red-500" />
              <div>
                <CardTitle className="text-2xl">Why Learning About Food is Important</CardTitle>
                <CardDescription className="text-secondary-foreground/80">
                  Understanding food helps us make better choices every day
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🧠</span>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Better Focus</h3>
                    <p className="text-muted-foreground">Learn which foods help you concentrate and think clearly.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl">😌</span>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Feel Calmer</h3>
                    <p className="text-muted-foreground">Discover foods that help you feel peaceful and relaxed.</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">⚡</span>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">More Energy</h3>
                    <p className="text-muted-foreground">Find out which foods give you steady energy all day long.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl">😊</span>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Feel Happier</h3>
                    <p className="text-muted-foreground">Learn about foods that can help boost your mood naturally.</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;
