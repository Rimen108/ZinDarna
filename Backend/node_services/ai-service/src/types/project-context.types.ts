
export interface ProjectContext {
    id: string;
    userId: string;
    name: string | null;
    description: string | null;

    roomType: string | null;

    length: number | null;
    width: number | null;
    height: number | null;

    budget: number | string | null;

    decorationStyle: string | null;
    status: string | null;

    roomPhotos: RoomPhotoContext[];
    selectedProducts: SelectedProductContext[];

    createdAt: string | null;
    updatedAt: string | null;
}

export interface RoomPhotoContext {
    photoId: string;
    fileName: string | null;
    contentType: string | null;
    uploadedAt: string | null;
}

export interface SelectedProductContext {
    productId: string;
    quantity: number | null;
    status: string | null;
    addedAt: string | null;
}
