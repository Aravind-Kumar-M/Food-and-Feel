//Importing React hooks and UI components
import { useState } from "react"; // Hooks (useState)
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Navigation } from "@/components/Navigation"; // Nested Component (Navbar)
import { Calendar, Plus, Trash2, TrendingUp } from "lucide-react";

// Array of feelings for rendering options
const feelings = [
  { name: "Happy", emoji: "😊", color: "happy" },
  { name: "Calm", emoji: "😌", color: "calm" },
  { name: "Energetic", emoji: "⚡", color: "energetic" },
  { name: "Tired", emoji: "😴", color: "tired" },
  { name: "Upset", emoji: "😞", color: "upset" },
];

export default function Dashboard() {
  // State: managing entries, form visibility, and new entry data
  const [entries, setEntries] = useState([  // State + Hooks
    {
      id: "1",
      date: "2024-01-08",
      time: "08:00",
      food: "🥣 Oatmeal with berries",
      feeling: "Happy",
      notes: "Had lots of energy for school!"
    },
    {
      id: "2",
      date: "2024-01-08",
      time: "12:30",
      food: "🥗 Salad with chicken",
      feeling: "Energetic",
      notes: "Felt strong after lunch"
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false); // State for conditional rendering of form
  const [newEntry, setNewEntry] = useState({ food: "", feeling: "", notes: "" }); // State for form inputs

  // Event Management: Add entry button functionality
  const addEntry = () => {
    if (!newEntry.food || !newEntry.feeling) return; // Validation

    const now = new Date();
    const entry = {
      id: Date.now().toString(),
      date: now.toISOString().split('T')[0],
      time: now.toTimeString().slice(0, 5),
      food: newEntry.food,
      feeling: newEntry.feeling,
      notes: newEntry.notes
    };

    // State update: adding a new entry
    setEntries([entry, ...entries]);
    setNewEntry({ food: "", feeling: "", notes: "" }); // Reset form
    setShowAddForm(false); // Hide form
  };

  // Event Management: Remove entry
  const removeEntry = (id) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  // Helper functions for UI (Styling & Emoji)
  const getFeelingColor = (feeling) => {
    const feelingObj = feelings.find(f => f.name === feeling);
    return feelingObj ? `bg-${feelingObj.color} text-${feelingObj.color}-foreground` : "bg-muted text-muted-foreground";
  };

  const getFeelingEmoji = (feeling) => {
    const feelingObj = feelings.find(f => f.name === feeling);
    return feelingObj ? feelingObj.emoji : "😐";
  };

  // Calculating mood stats dynamically
  const getMoodStats = () => {
    const moodCounts = feelings.reduce((acc, feeling) => {
      acc[feeling.name] = entries.filter(entry => entry.feeling === feeling.name).length;
      return acc;
    }, {});
    return moodCounts;
  };

  const moodStats = getMoodStats();

  return (
    // JSX: Defining UI layout
    <div className="min-h-screen bg-gradient-gentle"> {/* Styling with Tailwind */}
      
      {/* Nested Component: Navigation bar */}
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              My Food & Feeling Tracker 📊
            </h1>
            <p className="text-lg text-muted-foreground">
              Track what you eat and how it makes you feel!
            </p>
          </div>

          {/*Event Management: Toggles form visibility */}
          <Button
            variant="warm"
            size="lg"
            onClick={() => setShowAddForm(!showAddForm)} // Event handling
            className="gap-2"
          >
            <Plus size={20} />
            Add Entry
          </Button>
        </div>

        {/*Mood Statistics Section */}
        <Card className="mb-8 border-2 shadow-lg"> {/* Styling */}
          <CardHeader className="bg-gradient-cool text-accent-foreground">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp size={24} />
              Your Feeling Patterns
            </CardTitle>
            <CardDescription className="text-accent-foreground/80">
              See how often you feel different ways
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {/* Lists & Keys: Rendering feelings with map() */}
              {feelings.map((feeling) => (
                <div key={feeling.name} className="text-center"> {/* Key used for list rendering */}
                  <div className="text-4xl mb-2">{feeling.emoji}</div>
                  <div className="text-lg font-semibold text-foreground">{moodStats[feeling.name] || 0}</div>
                  <div className="text-sm text-muted-foreground">{feeling.name}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Conditional Rendering: Show Add Form only when true */}
        {showAddForm && (
          <Card className="mb-8 border-2 border-primary shadow-lg">
            <CardHeader className="bg-primary text-primary-foreground">
              <CardTitle>Add New Entry</CardTitle>
              <CardDescription className="text-primary-foreground/80">
                What did you eat and how do you feel?
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid gap-4">
                {/* Form Input with State */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    What did you eat? 🍽️
                  </label>
                  <Input
                    value={newEntry.food} // State Binding
                    onChange={(e) => setNewEntry({ ...newEntry, food: e.target.value })} // Event Management
                    placeholder="e.g., 🍎 Apple or 🥪 Sandwich"
                    className="text-lg"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    How do you feel? 😊
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                    {/*Lists & Keys + Event Handling */}
                    {feelings.map((feeling) => (
                      <Button
                        key={feeling.name} // Key
                        variant={newEntry.feeling === feeling.name ? feeling.color : "outline"}
                        size="sm"
                        onClick={() => setNewEntry({ ...newEntry, feeling: feeling.name })} // Event handling
                        className="gap-2"
                      >
                        {feeling.emoji}
                        {feeling.name}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Notes Input */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Any notes? 📝 (optional)
                  </label>
                  <Input
                    value={newEntry.notes}
                    onChange={(e) => setNewEntry({ ...newEntry, notes: e.target.value })}
                    placeholder="How did the food make you feel? What happened?"
                  />
                </div>

                {/* Buttons for saving and cancel */}
                <div className="flex gap-2">
                  <Button variant="default" onClick={addEntry} disabled={!newEntry.food || !newEntry.feeling}>
                    Save Entry
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddForm(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Entries List with Conditional Rendering */}
        <Card className="border-2 shadow-lg">
          <CardHeader className="bg-gradient-warm text-secondary-foreground">
            <CardTitle className="flex items-center gap-2">
              <Calendar size={24} />
              Your Food Journal
            </CardTitle>
            <CardDescription className="text-secondary-foreground/80">
              {entries.length} entries recorded
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            {entries.length === 0 ? (
              // Conditional Rendering for empty state
              <div className="text-center py-8">
                <div className="text-6xl mb-4">🍽️</div>
                <p className="text-lg text-muted-foreground mb-4">
                  No entries yet! Start tracking your food and feelings.
                </p>
                <Button variant="warm" onClick={() => setShowAddForm(true)}>
                  Add Your First Entry
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Lists & Keys: Rendering entries dynamically */}
                {entries.map((entry) => (
                  <div
                    key={entry.id} // Key for list
                    className="bg-background rounded-xl p-4 border border-border hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="outline" className="gap-1">
                            <Calendar size={14} />
                            {entry.date} at {entry.time}
                          </Badge>
                          <Badge className={getFeelingColor(entry.feeling)}>
                            {getFeelingEmoji(entry.feeling)} {entry.feeling}
                          </Badge>
                        </div>

                        <div className="text-lg font-medium text-foreground mb-1">
                          {entry.food}
                        </div>

                        {entry.notes && (
                          <p className="text-muted-foreground">{entry.notes}</p>
                        )}
                      </div>

                      {/* Event Handling: Delete button */}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeEntry(entry.id)} // Event handler
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
