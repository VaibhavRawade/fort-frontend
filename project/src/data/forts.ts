import fortRajgad from "@/assets/fort-rajgad.jpg";
import fortSinhagad from "@/assets/fort-sinhagad.jpg";
import fortRaigad from "@/assets/fort-raigad.jpg";
import fortPratapgad from "@/assets/fort-pratapgad.jpg";
import fortPurandar from "@/assets/fort-purandar.jpg";
import fortShivneri from "@/assets/fort-shivneri.jpg";
import fortTorna from "@/assets/fort-torna.jpg";

export interface Fort {
  id: string;
  name: string;
  location: string;
  description: string;
  difficulty: "Easy" | "Moderate" | "Difficult";
  altitude: string;
  image: string;
}

export const forts: Fort[] = [
  {
    id: "rajgad",
    name: "Rajgad",
    location: "Pune District",
    description: "Once the capital of the Maratha Empire under Chhatrapati Shivaji Maharaj, Rajgad stands majestically at 1,376 meters. Its three machis and the Balekilla offer breathtaking panoramic views of the Sahyadri range.",
    difficulty: "Moderate",
    altitude: "1,376 m",
    image: fortRajgad,
  },
  {
    id: "sinhagad",
    name: "Sinhagad",
    location: "Pune District",
    description: "Known as the Lion's Fort, Sinhagad witnessed the legendary Battle of Sinhagad in 1670. Perched at 1,312 meters, it offers stunning views and is one of the most popular trekking destinations near Pune.",
    difficulty: "Easy",
    altitude: "1,312 m",
    image: fortSinhagad,
  },
  {
    id: "raigad",
    name: "Raigad",
    location: "Raigad District",
    description: "The grand capital of the Maratha Empire where Shivaji Maharaj was coronated. At 820 meters, its massive fortifications, royal court, and the iconic Hirakani Buruj make it a must-visit heritage site.",
    difficulty: "Moderate",
    altitude: "820 m",
    image: fortRaigad,
  },
  {
    id: "pratapgad",
    name: "Pratapgad",
    location: "Satara District",
    description: "Built in 1656 by Shivaji Maharaj, Pratapgad is famous for the Battle of Pratapgad. Standing at 1,080 meters, it offers magnificent views of the Koyna valley and surrounding Sahyadri peaks.",
    difficulty: "Easy",
    altitude: "1,080 m",
    image: fortPratapgad,
  },
  {
    id: "purandar",
    name: "Purandar",
    location: "Pune District",
    description: "A twin fort comprising Purandar and Vajragad, this historic fortification rises to 1,387 meters. It is the birthplace of Sambhaji Maharaj and played a key role in Maratha history.",
    difficulty: "Moderate",
    altitude: "1,387 m",
    image: fortPurandar,
  },
  {
    id: "shivneri",
    name: "Shivneri",
    location: "Pune District (Junnar)",
    description: "The birthplace of Chhatrapati Shivaji Maharaj, Shivneri fort stands at 1,050 meters near Junnar. Its seven gates, freshwater springs, and the Shivai Devi temple make it historically significant.",
    difficulty: "Easy",
    altitude: "1,050 m",
    image: fortShivneri,
  },
  {
    id: "torna",
    name: "Torna",
    location: "Pune District",
    description: "The first fort captured by Shivaji Maharaj at the age of 16, Torna is the highest fort in the Pune district at 1,403 meters. The challenging trek rewards with spectacular views of the surrounding forts.",
    difficulty: "Difficult",
    altitude: "1,403 m",
    image: fortTorna,
  },
];
