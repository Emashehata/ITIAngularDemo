export interface Iproduct {
    id: number;
    name: string;
    price: number;
     imageUrl: string;
     categoryId: number;
     quantity: number;
     title: string;
     description: string;
     category: string;
     discountPercentage: number;
     rating: number;
     stock: number;
     tags: string[];
     brand: string;
     sku: string;
     weight: number;
     dimensions: {
         width: number;
         height: number;
         depth: number;
     };
     warrantyInformation: string;
     shippingInformation: string;
     availabilityStatus: string;
     reviews: {
         rating: number;
         comment: string;
         date: string;
         reviewerName: string;
         reviewerEmail: string;
     }[]
     returnPolicy: string;
        minimumOrderQuantity: number;
        meta: {
            createdAt: string;
            updatedAt: string;
            barcode: string;
            qrCode: string;
        };
        images: string[];
        thumbnail: string;


}

