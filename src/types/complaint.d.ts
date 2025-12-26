export interface IComplaint {
    _id: string;
    category: string;
    userId: string;
    status: string;
    createdAt: string;
    description: string;
    location: string;
    imageUrl?: string;
}
