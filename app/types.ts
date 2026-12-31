export type Edition = "JAVA" | "BEDROCK" | "CROSSPLAY";


  export const EDITION_COLORS: Record<string, string> = {
    "CROSSPLAY": "border-1 border-[var(--brand)] bg-[var(--brand)]/10 text-[var(--brand)]",
    "JAVA": "border-1 border-[var(--java)] bg-[var(--java)]/10 text-[var(--java)]",
    "BEDROCK": "border-1 border-[var(--bedrock)] bg-[var(--bedrock)]/10 text-[var(--bedrock)]",
  };

  export const STYLE_COLORS: Record<string, string> = {
    "vanilla": "border-1 border-green-600 bg-green-600/10 text-green-600",
    "tecnico": "border-1 border-yellow-600 bg-yellow-600/10 text-yellow-600",
    "create": "border-1 border-purple-600 bg-purple-600/10 text-purple-600",
    "modding": "border-1 border-blue-600 bg-blue-600/10 text-blue-600",
    "pvp": "border-1 border-red-600 bg-red-600/10 text-red-600",
    "construccion": "border-1 border-brown-600 bg-brown-600/10 text-brown-600",
    "smp_chill": "border-1 border-cyan-600 bg-cyan-600/10 text-cyan-600",
  };

  export const colorProfile: string[] = [
    "red-500",
    "green-500",
    "blue-500",
    "yellow-500",
  ];


export type PlayStyle =
  | "vanilla"
  | "tecnico"
  | "create"
  | "pvp"
  | "construccion"
  | "smp_chill"
  | (string & {});

export interface PlayerUserSummary {
  id: string;
  name: string | null;
  image: string | null;
}

export interface PlayerProfile {
  id: string;
  userId: string;
  gamertag: string;
  profilephoto: string | null;
  online: boolean;
  edition: Edition;
  mcVersion: string[];
  region: string;
  playStyles: PlayStyle[];
  timezone: string;
  activeHours: number[];
  hasMic: boolean;
  trustScore: number;
  bio: string | null;
  createdAt: string | Date;
  updatedAt: string | Date;
  user?: PlayerUserSummary;
}

export interface CreatePlayerProfileInput {
  gamertag: string;
  edition: Edition;
  mcVersion?: string[];
  region: string;
  playStyles?: PlayStyle[];
  timezone: string;
  activeHours?: number[];
  hasMic?: boolean;
  bio?: string | null;
}

export type UpdatePlayerProfileInput = Partial<CreatePlayerProfileInput>;

export interface ExplorerPerfilResponse {
  usuarios: PlayerProfile[];
}

export interface DiscoverFilters {
  edition?: Edition | "ALL";
  mcVersion?: string;
  region?: string;
  playStyle?: string;
  hasMic?: boolean;
  minTrustScore?: number;
}

export interface Session {
  id: string;
  name: string;
  email: string;
  image: string;
}

export interface Post {
  author: Author;
  id: string;
  title: string;
  desc: string;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Author {
  id: string;
  name: string;
  email: string;
  image: string;
}
