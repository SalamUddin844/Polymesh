import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Plus, 
  Layout, 
  ArrowLeft, 
  MoreHorizontal, 
  User, 
  Calendar,
  MessageSquare,
  Paperclip,
  Star,
  Settings
} from "lucide-react";

// Mock data - will be replaced with real API calls
const mockBoard = {
  id: "1",
  name: "Website Redesign",
  description: "Complete overhaul of company website",
  starred: true,
};

const mockLists = [
  {
    id: "1",
    title: "To Do",
    cards: [
      {
        id: "1",
        title: "Design new homepage",
        description: "Create wireframes and mockups for the new homepage layout",
        labels: ["Design", "High Priority"],
        assignees: ["RA"],
        comments: 3,
        attachments: 2,
        dueDate: "2024-01-15",
      },
      {
        id: "2",
        title: "User research interviews",
        description: "Conduct 5 user interviews to understand pain points",
        labels: ["Research"],
        assignees: ["SM", "RA"],
        comments: 1,
        attachments: 0,
        dueDate: null,
      },
    ],
  },
  {
    id: "2",
    title: "In Progress",
    cards: [
      {
        id: "3",
        title: "Update navigation menu",
        description: "Implement responsive navigation with mobile hamburger menu",
        labels: ["Development"],
        assignees: ["TH"],
        comments: 5,
        attachments: 1,
        dueDate: "2024-01-20",
      },
    ],
  },
  {
    id: "3",
    title: "Review",
    cards: [
      {
        id: "4",
        title: "Color scheme selection",
        description: "Finalize brand colors and create style guide",
        labels: ["Design", "Review"],
        assignees: ["RA"],
        comments: 2,
        attachments: 3,
        dueDate: "2024-01-10",
      },
    ],
  },
  {
    id: "4",
    title: "Done",
    cards: [
      {
        id: "5",
        title: "Competitive analysis",
        description: "Research and analyze 10 competitor websites",
        labels: ["Research"],
        assignees: ["FI"],
        comments: 0,
        attachments: 1,
        dueDate: null,
      },
    ],
  },
];

export default function Board() {
  const { id } = useParams();
  const [board] = useState(mockBoard);
  const [lists, setLists] = useState(mockLists);
  const [isAddListDialogOpen, setIsAddListDialogOpen] = useState(false);
  const [isAddCardDialogOpen, setIsAddCardDialogOpen] = useState(false);
  const [selectedListId, setSelectedListId] = useState<string>("");

  const handleAddList = (event: React.FormEvent) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    const title = formData.get("title") as string;
    
    const newList = {
      id: Date.now().toString(),
      title,
      cards: [],
    };
    
    setLists([...lists, newList]);
    setIsAddListDialogOpen(false);
  };

  const handleAddCard = (event: React.FormEvent) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    
    const newCard = {
      id: Date.now().toString(),
      title,
      description,
      labels: [],
      assignees: [],
      comments: 0,
      attachments: 0,
      dueDate: null,
    };
    
    setLists(lists.map(list => 
      list.id === selectedListId 
        ? { ...list, cards: [...list.cards, newCard] }
        : list
    ));
    setIsAddCardDialogOpen(false);
    setSelectedListId("");
  };

  const openAddCardDialog = (listId: string) => {
    setSelectedListId(listId);
    setIsAddCardDialogOpen(true);
  };

  const getLabelColor = (label: string) => {
    const colors = {
      "Design": "bg-task-purple/20 text-task-purple",
      "Development": "bg-task-blue/20 text-task-blue", 
      "Research": "bg-task-green/20 text-task-green",
      "High Priority": "bg-task-red/20 text-task-red",
      "Review": "bg-task-orange/20 text-task-orange",
    };
    return colors[label as keyof typeof colors] || "bg-muted text-muted-foreground";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/dashboard" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Dashboard</span>
              </Link>
              
              <div className="h-6 w-px bg-border" />
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-task-blue rounded-lg" />
                <div>
                  <h1 className="text-xl font-bold text-foreground">{board.name}</h1>
                  <p className="text-sm text-muted-foreground">Project Board</p>
                </div>
                <Button variant="ghost" size="sm">
                  <Star className={`w-4 h-4 ${board.starred ? 'fill-current text-yellow-500' : ''}`} />
                </Button>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Team Members */}
              <div className="flex items-center -space-x-2">
                <Avatar className="w-8 h-8 border-2 border-background">
                  <AvatarFallback className="text-xs">RA</AvatarFallback>
                </Avatar>
                <Avatar className="w-8 h-8 border-2 border-background">
                  <AvatarFallback className="text-xs">SM</AvatarFallback>
                </Avatar>
                <Avatar className="w-8 h-8 border-2 border-background">
                  <AvatarFallback className="text-xs">TH</AvatarFallback>
                </Avatar>
                <Button variant="outline" size="sm" className="w-8 h-8 rounded-full p-0 ml-2">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4 mr-2" />
                    Board Settings
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <User className="w-4 h-4 mr-2" />
                    Manage Members
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="w-4 h-4 mr-2" />
                    Board Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    Delete Board
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Board Content */}
      <main className="p-6">
        <div className="flex space-x-6 overflow-x-auto pb-6">
          {/* Lists */}
          {lists.map((list) => (
            <div key={list.id} className="flex-shrink-0 w-80">
              <Card className="bg-muted/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-semibold text-foreground">
                      {list.title}
                      <span className="ml-2 text-xs text-muted-foreground">
                        ({list.cards.length})
                      </span>
                    </CardTitle>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openAddCardDialog(list.id)}>
                          <Plus className="w-4 h-4 mr-2" />
                          Add Card
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          Edit List
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Delete List
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {/* Cards */}
                  {list.cards.map((card) => (
                    <Card key={card.id} className="bg-card hover:shadow-md transition-shadow cursor-pointer group">
                      <CardContent className="p-3">
                        {/* Labels */}
                        {card.labels.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-2">
                            {card.labels.map((label) => (
                              <span
                                key={label}
                                className={`px-2 py-1 text-xs rounded-md font-medium ${getLabelColor(label)}`}
                              >
                                {label}
                              </span>
                            ))}
                          </div>
                        )}
                        
                        {/* Card Title */}
                        <h4 className="font-medium text-sm text-foreground mb-1 group-hover:text-primary transition-colors">
                          {card.title}
                        </h4>
                        
                        {/* Description */}
                        {card.description && (
                          <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                            {card.description}
                          </p>
                        )}
                        
                        {/* Card Footer */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {card.dueDate && (
                              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                <Calendar className="w-3 h-3" />
                                <span>{new Date(card.dueDate).toLocaleDateString()}</span>
                              </div>
                            )}
                            {card.comments > 0 && (
                              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                <MessageSquare className="w-3 h-3" />
                                <span>{card.comments}</span>
                              </div>
                            )}
                            {card.attachments > 0 && (
                              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                <Paperclip className="w-3 h-3" />
                                <span>{card.attachments}</span>
                              </div>
                            )}
                          </div>
                          
                          {/* Assignees */}
                          {card.assignees.length > 0 && (
                            <div className="flex items-center -space-x-1">
                              {card.assignees.map((assignee) => (
                                <Avatar key={assignee} className="w-6 h-6 border border-background">
                                  <AvatarFallback className="text-xs">{assignee}</AvatarFallback>
                                </Avatar>
                              ))}
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {/* Add Card Button */}
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    onClick={() => openAddCardDialog(list.id)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add a card
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
          
          {/* Add List Button */}
          <div className="flex-shrink-0 w-80">
            <Dialog open={isAddListDialogOpen} onOpenChange={setIsAddListDialogOpen}>
              <DialogTrigger asChild>
                <Card className="bg-muted/30 border-dashed border-2 hover:bg-muted/50 transition-colors cursor-pointer">
                  <CardContent className="flex items-center justify-center py-8">
                    <div className="text-center">
                      <Plus className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Add another list</p>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New List</DialogTitle>
                  <DialogDescription>
                    Create a new list to organize your tasks
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddList}>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">List Title</Label>
                      <Input
                        id="title"
                        name="title"
                        placeholder="Enter list title"
                        required
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setIsAddListDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Add List</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </main>

      {/* Add Card Dialog */}
      <Dialog open={isAddCardDialogOpen} onOpenChange={setIsAddCardDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Card</DialogTitle>
            <DialogDescription>
              Create a new task card
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddCard}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="card-title">Card Title</Label>
                <Input
                  id="card-title"
                  name="title"
                  placeholder="Enter card title"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="card-description">Description</Label>
                <Textarea
                  id="card-description"
                  name="description"
                  placeholder="Add a description..."
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddCardDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add Card</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
