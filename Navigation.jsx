import { Button } from "@/components/ui/button"; 
import { useLocation, useNavigate } from "react-router-dom"; 
import { Home, Book, Brain, BarChart3, FileText } from "lucide-react"; 

export const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home", variant: "default" },
    { path: "/learn", icon: Book, label: "Learn", variant: "cool" },
    { path: "/quiz", icon: Brain, label: "Quiz", variant: "warm" },
    { path: "/dashboard", icon: BarChart3, label: "My Tracker", variant: "secondary" },
    { path: "/usecase", icon: FileText, label: "Use Case 1", variant: "outline" }, // ✅ Goes back to landing UseCase
    { path: "/healthy-habits", icon: FileText, label: "Use Case 2", variant: "outline" }, // ✅ Healthy Habits
  ];
  

  return (
    <nav className="bg-gradient-gentle border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">🍎</span>
            </div>
            <h1 className="text-xl font-bold text-foreground">Food & Feelings</h1>
          </div>

          <div className="flex gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Button
                  key={item.path}
                  variant={isActive ? item.variant : "ghost"}
                  size="sm"
                  onClick={() => navigate(item.path)}
                  className="gap-2"
                >
                  <Icon size={16} />
                  <span className="hidden sm:inline">{item.label}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};
