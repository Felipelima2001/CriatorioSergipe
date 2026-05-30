export interface Ave {
  id: number;
  anilha: string;
  nome: string;
  especie: string;
  sexo: string;
  dataNascimento: string;
  paiId?: number | null;
  maeId?: number | null;
  observacoes: string;
}

export interface GenealogyNode {
  id: number;
  nome: string;
  anilha: string;
  sexo: string;
  children: GenealogyNode[];
}

export interface AuthResponse {
  token: string;
  userName: string;
  expiresAt: string;
}
