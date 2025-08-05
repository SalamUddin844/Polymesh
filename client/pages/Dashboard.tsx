import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Layout, Search, Star, Clock, Users, MoreHorizontal, User } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// Mock data - will be replaced with real API calls
const mockBoards = [
  {
    id: "1",
    name: "Website Redesign",
    description: "Complete overhaul of company website",
    color: "bg-task-blue",
    starred: true,
    lastActivity: "2 hours ago",
    members: 4,
  },
  {
    id: "2", 
    name: "Mobile App Development",
    description: "React Native app for iOS and Android",
    color: "bg-task-green",
    starred: false,
    lastActivity: "1 day ago",
    members: 6,
  },
  {
    id: "3",
    name: "Marketing Campaign",
    description: "Q4 product launch campaign",
    color: "bg-task-purple",
    starred: true,
    lastActivity: "3 days ago",
    members: 3,
  },
  {
    id: "4",
    name: "Product Research",
    description: "User research and competitor analysis",
    color: "bg-task-orange",
    starred: false,
    lastActivity: "1 week ago",
    members: 2,
  },
];

export default function Dashboard() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [boards, setBoards] = useState(mockBoards);

  const filteredBoards = boards.filter(board =>
    board.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    board.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const starredBoards = filteredBoards.filter(board => board.starred);
  const recentBoards = filteredBoards.filter(board => !board.starred);

  const handleCreateBoard = (event: React.FormEvent) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    
    const newBoard = {
      id: Date.now().toString(),
      name,
      description,
      color: "bg-task-blue",
      starred: false,
      lastActivity: "Just now",
      members: 1,
    };
    
    setBoards([newBoard, ...boards]);
    setIsCreateDialogOpen(false);
  };

  const toggleStar = (boardId: string) => {
    setBoards(boards.map(board => 
      board.id === boardId ? { ...board, starred: !board.starred } : board
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Layout className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-2xl font-bold text-foreground">Polymesh</span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                    <Avatar className="w-6 h-6">
                      <AvatarFallback className="text-xs">RA</AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:inline">Rihan Ahmed</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Top Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Your Boards</h1>
            <p className="text-muted-foreground mt-1">Organize and track your projects</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search boards..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Board
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Board</DialogTitle>
                  <DialogDescription>
                    Set up a new board to organize your project tasks
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateBoard}>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Board Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Enter board name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Input
                        id="description"
                        name="description"
                        placeholder="What's this board about?"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Create Board</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Starred Boards */}
        {starredBoards.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
              <h2 className="text-xl font-semibold">Starred Boards</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {starredBoards.map((board) => (
                <BoardCard key={board.id} board={board} onToggleStar={toggleStar} />
              ))}
            </div>
          </div>
        )}

        {/* All Boards */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Layout className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-xl font-semibold">Recent Boards</h2>
          </div>
          
          {recentBoards.length === 0 ? (
            <div className="text-center py-16">
              <Layout className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">No boards found</h3>
              <p className="text-muted-foreground mb-6">Create your first board to get started</p>
              <Button onClick={() => setIsCreateDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Board
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {recentBoards.map((board) => (
                <BoardCard key={board.id} board={board} onToggleStar={toggleStar} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

interface BoardCardProps {
  board: {
    id: string;
    name: string;
    description: string;
    color: string;
    starred: boolean;
    lastActivity: string;
    members: number;
  };
  onToggleStar: (boardId: string) => void;
}

function BoardCard({ board, onToggleStar }: BoardCardProps) {
  return (
    <Card className="group hover:shadow-md transition-shadow cursor-pointer">
      <Link to={`/board/${board.id}`}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className={`w-12 h-8 ${board.color} rounded-md mb-3`} />
            <DropdownMenu>
              <DropdownMenuTrigger asChild onClick={(e) => e.preventDefault()}>
                <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 h-8 w-8 p-0">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onToggleStar(board.id)}>
                  <Star className={`w-4 h-4 mr-2 ${board.starred ? 'fill-current text-yellow-500' : ''}`} />
                  {board.starred ? 'Unstar' : 'Star'}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <CardTitle className="text-base leading-tight">{board.name}</CardTitle>
          <CardDescription className="text-sm line-clamp-2">{board.description}</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{board.lastActivity}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-3 h-3" />
              <span>{board.members}</span>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
