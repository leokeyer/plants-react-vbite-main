
import { Card, CardContent } from "@/components/ui/card";
import { Plant } from "../types/plant";
import { useNavigate } from "react-router-dom";

interface PlantCardProps {
  plant: Plant;
}

const PlantCard = ({ plant }: PlantCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/plant/${plant.plant_id}`);
  };

  return (
    <Card 
      className="overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 bg-white/80 backdrop-blur-sm border-green-200/50"
      onClick={handleClick}
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={plant.plant_image}
          alt={plant.plant_name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg text-green-800 mb-2">{plant.plant_name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{plant.plant_description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-green-600">¥{plant.plant_price}</span>
          <span className="text-sm text-gray-500 bg-green-50 px-2 py-1 rounded-full">查看</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default PlantCard;
