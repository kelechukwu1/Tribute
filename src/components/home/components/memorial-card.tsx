import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Memorial } from "@/interfaces/home/memorial.interface";
import { Heart, Users } from "lucide-react";

interface MemorialCardProps {
  memorial: Memorial;
}

export const MemorialCard = ({ memorial }: MemorialCardProps) => {
  return (
    <Link href={`/memorials/${memorial.id}`} className="group block h-full">
      <Card className="h-full overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg bg-card">
        {/* Cover Image Area */}
        <div className="relative h-48 w-full overflow-hidden bg-muted">
          <Image
            src={memorial.coverImage}
            alt={`Cover photo for ${memorial.name}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <Badge className="absolute top-4 left-4 bg-background/80 text-foreground hover:bg-background/90 backdrop-blur-sm border-none">
            {memorial.category}
          </Badge>
        </div>

        {/* Avatar & Content */}
        <CardContent className="relative pt-12 pb-6 px-6">
          <div className="absolute -top-10 left-6 rounded-full border-4 border-card overflow-hidden w-20 h-20 bg-muted">
            <Image
              src={memorial.avatarImage}
              alt={memorial.name}
              fill
              className="object-cover"
              sizes="80px"
            />
          </div>
          
          <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
            {memorial.name}
          </h3>
          <p className="text-sm font-medium text-muted-foreground mb-3">
            {new Date(memorial.birthDate).getFullYear()} - {new Date(memorial.passingDate).getFullYear()}
          </p>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {memorial.shortBio}
          </p>
        </CardContent>

        <CardFooter className="px-6 py-4 border-t border-border flex items-center justify-between bg-muted/30">
          <div className="flex items-center text-muted-foreground text-sm gap-1.5">
            <Heart className="w-4 h-4 fill-current text-custom-red-1" />
            <span className="font-medium">{memorial.tributeCount}</span>
          </div>
          <div className="flex items-center text-muted-foreground text-sm gap-1.5">
            <Users className="w-4 h-4" />
            <span className="font-medium">{memorial.visitorCount.toLocaleString()} visitors</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
};
