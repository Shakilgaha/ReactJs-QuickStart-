export interface ExampleItem {
  id: string;
  name: string;
  category: string;
  price: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface CreateExampleItemPayload {
  name: string;
  category: string;
  price: number;
  status?: 'active' | 'inactive';
}

export interface UpdateExampleItemPayload extends Partial<CreateExampleItemPayload> {
  id: string;
}
