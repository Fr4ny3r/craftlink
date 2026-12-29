export type Edition = "JAVA" | "BEDROCK" | "CROSSPLAY";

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
