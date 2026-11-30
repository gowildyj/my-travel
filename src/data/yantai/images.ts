export const photo = (id: string) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const images = {
    hero: photo("photo-1516483638261-f4dbaf036963"),
    city: photo("photo-1519608487953-e999c86e7455"),
    food: photo("photo-1563245372-f21724e3856d"),
    cafe: photo("photo-1501339847302-ac426a4a7cbb"),
    shopping: photo("photo-1519567241046-7f570eee3ce6"),
    spa: photo("photo-1540555700478-4be289fbecef"),
    airport: photo("photo-1436491865332-7a61a109cc05"),
    market: photo("photo-1511690743698-d9d85f2fbf38"),
};
