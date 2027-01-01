export type GalleryImage = {
    url: string;
    title?: string;
    subtitle?: string;
    description?: string;
    location?: string;
    alt?: string;
};

export const GALLERY_ROOT = process.env.PUBLIC_URL + "/gallery/";

export const FRANCE_images: GalleryImage[] = [
    {
        url: GALLERY_ROOT + "FRANCE/20230117_Paris1.jpg",
        alt: "Visitors overlooking the Paris rooftops from Montmartre on a grey morning",
        title: "On the Montmartre Hill",
        subtitle: "Sacré-Cœur, colline de montmartre",
        description: "AM 09:30. Quiet morning on Montmartre Hill, in front of the Basilique du Sacré-Cœur. A panoramic view of Paris unfolds below.",
        location: "https://www.google.com/maps/place/Sacr%C3%A9-C%C5%93ur/",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230117_Paris2.jpg",
        alt: "The warmly lit windows of Ober Mamma at night",
        title: "Ober Mamma",
        description: "PM 18:30. The truffle pasta was excellent.",
        location: "https://www.google.co.kr/maps/place/Ober+Mamma/",
    },
    {
        url: GALLERY_ROOT + "FRANCE/20230118_Paris3.jpg",
        alt: "The arched windows and clock of the Musée d’Orsay",
        title: "Musée d'Orsay",
        description: "PM 13:15. Exterior view of the Musée d'Orsay, including its iconic clock.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230118_Paris4.jpg",
        alt: "Bare trees along the sunlit façade of the Louvre",
        title: "Walking around the Louvre",
        subtitle: "Musée du Louvre",
        description: "PM 13:20. Exterior view of the Musée du Louvre.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230118_Paris5.jpg",
        alt: "The glass pyramid in the Louvre courtyard",
        title: "Inside the Louvre",
        subtitle: "Musée du Louvre",
        description: "PM 15:10. The iconic glass pyramid and the Louvre Museum.",
    },
    {
        url: GALLERY_ROOT + "FRANCE/20230119_Paris6.jpg",
        alt: "Tall stained-glass panels around the altar of Sainte-Chapelle",
        title: "Sainte-Chapelle",
        subtitle: "Sainte-Chapelle",
        description: "AM 10:40. The harmonious stained glass windows create a fantastic view.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230119_Paris7.jpg",
        alt: "A view up into the vaults and stained glass of Sainte-Chapelle",
        title: "Sainte-Chapelle (2)",
        subtitle: "Sainte-Chapelle",
        description: "AM 11:00. The harmonious stained glass windows create a fantastic view.",
    },
    {
        url: GALLERY_ROOT + "FRANCE/20230120_Paris8.jpg",
        alt: "The Arc de Triomphe against a partly cloudy sky",
        title: "Étoile",
        subtitle: "Arc de Triomphe",
        description: "AM 10:00. Quiet morning on the Étoile, in front of the Arc de Triomphe.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230120_Paris9.jpg",
        alt: "The Eiffel Tower above the avenues radiating from the Arc de Triomphe",
        title: "Étoile Observatory",
        subtitle: "Arc de Triomphe Observatory",
        description: "AM 11:30.",
    },
    {   
        url: GALLERY_ROOT + "FRANCE/20230120_Paris10.jpg",
        alt: "Paintings lining a skylit gallery in the Louvre",
        title: "Musée du Louvre",
        subtitle: "Musee du Louvre",
        description: "PM 15:00.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230120_Paris11.jpg",
        alt: "Gilded arches and ceiling paintings in the Louvre",
        title: "Musée du Louvre",
        subtitle: "Musee du Louvre",
        description: "PM 19:00.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230121_Paris12.jpg",
        alt: "Chandeliers in the gilded Grand Foyer of the Palais Garnier",
        title: "Palais Garnier",
        subtitle: "Palais Garnier",
        description: "PM 16:40. The Grand Foyer.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230122_Paris13.jpg",
        alt: "The Eiffel Tower and the lights of Paris seen from Montparnasse",
        title: "Montparnasse 56th floor",
        subtitle: "Montparnasse 56th floor",
        description: "PM 18:15.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230123_Paris14.jpg",
        alt: "Red escalators crossing the exterior of the Centre Pompidou",
        title: "The Centre Pompidou",
        subtitle: "The Centre Pompidou",
        description: "PM 15:30.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230123_Paris15.jpg",
        alt: "The illuminated façade of the Palais Garnier",
        title: "Palais Garnier",
        subtitle: "Palais Garnier",
        description: "PM 19:00.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230124_Paris16.png",
        alt: "Fountains in front of the pink Disneyland Paris hotel",
        title: "Disney Land Paris",
        subtitle: "Disney Land Paris",
        description: "PM 14:00.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230124_Paris17.jpg",
        alt: "The Disneyland Paris castle lit in pink and blue",
        title: "Disney Land Paris",
        subtitle: "Disney Land Paris",
        description: "PM 19:55. During the Light Show.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230126_Strasbourg18.jpg",
        alt: "A tour boat alongside colourful canal houses in Strasbourg",
        title: "Batorama Pier",
        subtitle: "Batorama",
        description: "PM 15:45. Strasbourg.",
    },
    { 
        url: GALLERY_ROOT + "FRANCE/20230126_Strasbourg19.jpg",
        alt: "The red stone exterior of Strasbourg Cathedral",
        title: "Cathédrale Notre-Dame de Strasbourg",
        subtitle: "Cathédrale Notre-Dame de Strasbourg",
        description: "PM 16:50.",
    },
    {   
        url: GALLERY_ROOT + "FRANCE/20230127_Paris20.jpg",
        alt: "A footbridge crossing the Canal Saint-Martin",
        title: "Canal Saint-Martin",
        subtitle: "Le Canal Saint-Martin",
        description: "PM 13:50.",
    },
];

export const BELGIUM_images: GalleryImage[] = [
    { url: GALLERY_ROOT + "BELGIUM/20230127_Brussels1.jpg", alt: "Shop windows beneath the arches of a Brussels arcade" },
    { url: GALLERY_ROOT + "BELGIUM/20230127_Brussels2.jpg", alt: "Grand Place illuminated at night in Brussels" },
    { url: GALLERY_ROOT + "BELGIUM/20230128_Brussels3.jpg", alt: "A formal garden in front of a palace in Brussels" },
    { url: GALLERY_ROOT + "BELGIUM/20230128_Brussels4.jpg", alt: "Triumphal arch between curved colonnades in Brussels" },
    { url: GALLERY_ROOT + "BELGIUM/20230128_Brussels5.jpg", alt: "Winter sunlight on a pond in a Brussels park" },
    { url: GALLERY_ROOT + "BELGIUM/20230128_Brussels6.jpg", alt: "A glass dome beside a garden in Brussels" },
    { url: GALLERY_ROOT + "BELGIUM/20230128_Brussels7.jpg", alt: "A curved building with colourful window panels in Brussels" },
    { url: GALLERY_ROOT + "BELGIUM/20230128_Brussels8.jpg", alt: "Statues on the columns of a vaulted church in Brussels" },
    { url: GALLERY_ROOT + "BELGIUM/20230128_Brussels9.jpg", alt: "A clock tower and classical portico on a Brussels square" },
    { url: GALLERY_ROOT + "BELGIUM/20230129_Antwerpen10.jpg", alt: "The vaulted glass roof and stone arches of Antwerpen-Centraal station" },
    { url: GALLERY_ROOT + "BELGIUM/20230129_Antwerpen11.jpg", alt: "A fountain and ornate gabled buildings on an Antwerp square" },
    { url: GALLERY_ROOT + "BELGIUM/20230130_Brussels12.jpg", alt: "Sunlit guild houses on Grand Place in Brussels" },
];
export const NETHERLANDS_images: GalleryImage[] = [
    { url: GALLERY_ROOT + "NETHERLANDS/20230130_Amsterdam1.jpg", alt: "The brick towers of the Rijksmuseum at dusk" },
    { url: GALLERY_ROOT + "NETHERLANDS/20230131_Amsterdam2.jpg", alt: "A detailed sailing ship model in an Amsterdam museum" },
    { url: GALLERY_ROOT + "NETHERLANDS/20230131_Amsterdam3.jpg", alt: "Bookshelves and iron galleries in a tall library in Amsterdam" },
    { url: GALLERY_ROOT + "NETHERLANDS/20230131_Amsterdam4.jpg", alt: "A canal lined with narrow houses in Amsterdam" },
    { url: GALLERY_ROOT + "NETHERLANDS/20230201_Amsterdam5.jpg", alt: "A chandelier in an ornate interior in Amsterdam" },
    { url: GALLERY_ROOT + "NETHERLANDS/20230201_Amsterdam6.jpg", alt: "A colourful flower shop in Amsterdam" },
    { url: GALLERY_ROOT + "NETHERLANDS/20230201_Amsterdam7.jpg", alt: "Leafless trees and moored boats along an Amsterdam canal" },
    { url: GALLERY_ROOT + "NETHERLANDS/20230201_Amsterdam8.jpg", alt: "A busy Amsterdam street beneath a blue sky" },
    { url: GALLERY_ROOT + "NETHERLANDS/20230201_Amsterdam9.jpg", alt: "Crowds outside the Royal Palace on Dam Square" },
    { url: GALLERY_ROOT + "NETHERLANDS/20230201_Amsterdam10.jpg", alt: "Lights on the Amsterdam waterfront at dusk" },
];
export const SWISS_images: GalleryImage[] = [
    { url: GALLERY_ROOT + "SWISS/20230202_Bern1.jpg", alt: "A Bern street with glass and stone façades" },
    { url: GALLERY_ROOT + "SWISS/20230202_Bern2.jpg", alt: "The domed Swiss Federal Palace in Bern" },
    { url: GALLERY_ROOT + "SWISS/20230202_Bern3.jpg", alt: "A river winding between wooded slopes and rooftops in Bern" },
    { url: GALLERY_ROOT + "SWISS/20230202_Bern4.jpg", alt: "A bridge over the river in Bern" },
    { url: GALLERY_ROOT + "SWISS/20230202_Bern5.jpg", alt: "Red roofs and a church spire across the river in Bern" },
    { url: GALLERY_ROOT + "SWISS/20230202_Bern6.jpg", alt: "Bern rooftops under an overcast winter sky" },
    { url: GALLERY_ROOT + "SWISS/20230202_Train7.jpg", alt: "Alpine peaks at sunset seen through a train window" },
    { url: GALLERY_ROOT + "SWISS/20230203_Jungfrau8.jpg", alt: "A glacier between snow-covered peaks in the Jungfrau region" },
    { url: GALLERY_ROOT + "SWISS/20230203_Jungfrau9.jpg", alt: "A snow-covered valley below steep alpine cliffs" },
    { url: GALLERY_ROOT + "SWISS/20230203_Mannlichen10.jpg", alt: "A mountain panorama from Männlichen" },
    { url: GALLERY_ROOT + "SWISS/20230203_Mannlichen11.jpg", alt: "A person standing in a snowy landscape at Männlichen" },
    { url: GALLERY_ROOT + "SWISS/20230203_Interlaken12.jpg", alt: "Pink clouds over the mountain silhouettes in Interlaken" },
    { url: GALLERY_ROOT + "SWISS/20230203_Interlaken13.jpg", alt: "A street in Interlaken at sunset under a vivid pink sky" },
];
export const TURKIYE_images: GalleryImage[] = [
    { url: GALLERY_ROOT + "TURKIYE/20230207_Istanbul1.jpg", alt: "A snow-dusted garden in front of a palace in Istanbul" },
    { url: GALLERY_ROOT + "TURKIYE/20230207_Istanbul2.jpg", alt: "An ornate gateway beneath grey skies in Istanbul" },
    { url: GALLERY_ROOT + "TURKIYE/20230207_Istanbul3.jpg", alt: "Sunlit rooftops overlooking the water in Istanbul" },
    { url: GALLERY_ROOT + "TURKIYE/20230207_Istanbul4.jpg", alt: "A bridge and shoreline in the afternoon light in Istanbul" },
    { url: GALLERY_ROOT + "TURKIYE/20230207_Istanbul5.jpg", alt: "Ships on the water below the Istanbul skyline" },
    { url: GALLERY_ROOT + "TURKIYE/20230207_Istanbul6.jpg", alt: "An orange glow over the bridges of Istanbul" },
    { url: GALLERY_ROOT + "TURKIYE/20230207_Istanbul7.jpg", alt: "City lights reflected on the water in Istanbul" },
    { url: GALLERY_ROOT + "TURKIYE/20230208_Istanbul8.jpg", alt: "A low building with a broad roof in an Istanbul park" },
    { url: GALLERY_ROOT + "TURKIYE/20230208_Istanbul9.jpg", alt: "Ferries moored by the waterfront with a mosque on the skyline" },
    { url: GALLERY_ROOT + "TURKIYE/20230208_Cappadocia10.jpg", alt: "Streetlights among the rock formations of Cappadocia at night" },
    { url: GALLERY_ROOT + "TURKIYE/20230209_Cappadocia11.jpg", alt: "Snow on the rooftops and carved rock dwellings of Cappadocia" },
    { url: GALLERY_ROOT + "TURKIYE/20230210_Istanbul12.jpg", alt: "Shops under a series of striped arches in an Istanbul bazaar" },
    { url: GALLERY_ROOT + "TURKIYE/20230210_Istanbul13.jpg", alt: "The evening sky over the water in Istanbul" },
    { url: GALLERY_ROOT + "TURKIYE/20230211_Istanbul14.jpg", alt: "Rows of illuminated columns in the Basilica Cistern" },
    { url: GALLERY_ROOT + "TURKIYE/20230211_Istanbul15.jpg", alt: "Chandeliers beneath a vast dome in Istanbul" },
    { url: GALLERY_ROOT + "TURKIYE/20230211_Istanbul16.jpg", alt: "Boats crossing the blue water between the shores of Istanbul" },
];
export const GREECE_images: GalleryImage[] = [
    { url: GALLERY_ROOT + "GREECE/20230213_Santorini1.jpg", alt: "A green field overlooking white houses and the sea in Santorini" },
    { url: GALLERY_ROOT + "GREECE/20230213_Santorini2.jpg", alt: "Whitewashed terraces and a blue dome above the Santorini caldera" },
    { url: GALLERY_ROOT + "GREECE/20230213_Santorini3.jpg", alt: "Blue church domes and sunlight on the water in Santorini" },
    { url: GALLERY_ROOT + "GREECE/20230214_Athens4.jpg", alt: "The Acropolis rising above the trees in Athens" },
    { url: GALLERY_ROOT + "GREECE/20230214_Athens5.jpg", alt: "The rooftops of Athens stretching to the surrounding hills" },
    { url: GALLERY_ROOT + "GREECE/20230214_Athens6.jpg", alt: "The Acropolis in golden evening light" },
    { url: GALLERY_ROOT + "GREECE/20230214_Athens7.jpg", alt: "The illuminated Acropolis after sunset" },
    { url: GALLERY_ROOT + "GREECE/20230215_Athens8.jpg", alt: "Rows of stone seats in an ancient theatre in Athens" },
    { url: GALLERY_ROOT + "GREECE/20230215_Athens9.jpg", alt: "A long row of columns at the Parthenon" },
    { url: GALLERY_ROOT + "GREECE/20230215_Athens10.jpg", alt: "A two-storey colonnade among ruins in Athens" },
    { url: GALLERY_ROOT + "GREECE/20230215_Athens11.jpg", alt: "A covered walkway lined with white columns in Athens" },
    { url: GALLERY_ROOT + "GREECE/20230215_Athens12.jpg", alt: "Looking up at the stone columns of a temple in Athens" },
    { url: GALLERY_ROOT + "GREECE/20230215_Athens13.jpg", alt: "A corner of a classical temple surrounded by columns in Athens" },
];
export const ITALY_images: GalleryImage[] = [
    { url: GALLERY_ROOT + "ITALY/20230216_Rome1.jpg", alt: "The portico and dome of the Pantheon in Rome" },
    { url: GALLERY_ROOT + "ITALY/20230216_Rome2.jpg", alt: "The white marble steps and colonnade of the Vittoriano in Rome" },
    { url: GALLERY_ROOT + "ITALY/20230216_Rome3.png", alt: "The arches of the Colosseum at sunset" },
    { url: GALLERY_ROOT + "ITALY/20230216_Rome5.jpg", alt: "The illuminated Trevi Fountain at night" },
    { url: GALLERY_ROOT + "ITALY/20230217_Vatican7.jpg", alt: "An ornate vaulted ceiling in the Vatican Museums" },
    { url: GALLERY_ROOT + "ITALY/20230217_Rome9.jpg", alt: "A bridge leading to the Palace of Justice in Rome" },
    { url: GALLERY_ROOT + "ITALY/20230218_Rome10.jpg", alt: "A street leading downhill towards the Colosseum" },
    { url: GALLERY_ROOT + "ITALY/20230219_Venice11.jpg", alt: "A green dome overlooking a Venetian canal" },
    { url: GALLERY_ROOT + "ITALY/20230219_Venice12.jpg", alt: "Lights reflected on a Venice canal at night" },
    { url: GALLERY_ROOT + "ITALY/20230220_Venice13.jpg", alt: "Boats beneath a bridge on the Grand Canal in Venice" },
    { url: GALLERY_ROOT + "ITALY/20230220_Venice15.jpg", alt: "A sunlit square surrounded by arcades in Venice" },
    { url: GALLERY_ROOT + "ITALY/20230220_Venice18.jpg", alt: "Paintings in a gilded ceiling in Venice" },
    { url: GALLERY_ROOT + "ITALY/20230220_Venice20.jpg", alt: "Visitors outside St Mark’s Basilica" },
    { url: GALLERY_ROOT + "ITALY/20230220_Venice21.jpg", alt: "A panorama across the terracotta rooftops of Venice" },
    { url: GALLERY_ROOT + "ITALY/20230220_Venice22.jpg", alt: "A water bus and a pedestrian bridge on the Grand Canal in Venice" },
    { url: GALLERY_ROOT + "ITALY/20230220_Venice23.jpg", alt: "Illuminated arcades on St Mark’s Square at night" },
    { url: GALLERY_ROOT + "ITALY/20230221_Venice25.jpg", alt: "Pedestrians between brightly painted houses in the Venetian lagoon" },
];

export const JAPAN_images: GalleryImage[] = [
];
export const AUSTRIA_images: GalleryImage[] = [];
export const HUNGARY_images: GalleryImage[] = [];
export const CZECH_images: GalleryImage[] = [];
export const SPAIN_images: GalleryImage[] = [];

export type Album = {
    key: string;
    country: string;
    cities: string;
    images: GalleryImage[];
    cover?: string;
};

const albums: Album[] = [
    { key: "france", country: "France", cities: "Paris, Colmar, Strasbourg", images: FRANCE_images, cover: "20230120_Paris11.jpg" },
    { key: "belgium", country: "Belgium", cities: "Brussels, Antwerpen", images: BELGIUM_images, cover: "20230130_Brussels12.jpg" },
    { key: "netherlands", country: "Netherlands", cities: "Amsterdam", images: NETHERLANDS_images, cover: "20230201_Amsterdam7.jpg" },
    { key: "swiss", country: "Switzerland", cities: "Bern, Interlaken, Jungfrau", images: SWISS_images, cover: "20230203_Jungfrau8.jpg" },
    { key: "turkiye", country: "Türkiye", cities: "Istanbul, Cappadocia", images: TURKIYE_images, cover: "20230211_Istanbul14.jpg" },
    { key: "greece", country: "Greece", cities: "Santorini, Athens", images: GREECE_images, cover: "20230213_Santorini2.jpg" },
    { key: "italy", country: "Italy", cities: "Rome, Vatican, Venice", images: ITALY_images, cover: "20230220_Venice22.jpg" },
    { key: "japan", country: "Japan", cities: "Fukuoka, Tokyo, Kyoto", images: JAPAN_images },
    { key: "austria", country: "Austria", cities: "Vienna", images: AUSTRIA_images },
    { key: "hungary", country: "Hungary", cities: "Budapest", images: HUNGARY_images },
    { key: "czech", country: "Czechia", cities: "Prague", images: CZECH_images },
    { key: "spain", country: "Spain", cities: "Barcelona", images: SPAIN_images },
];

export const galleryAlbums = albums.filter(album => album.images.length > 0);
