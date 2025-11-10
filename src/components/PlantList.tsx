
import { useEffect, useState } from "react";
import { Plant } from "../types/plant";
import { fetchPlants } from "../services/api";
import { mockPlants } from "../data/plants";
import PlantCard from "./PlantCard";

const PlantList = () => {
  const [plants, setPlants] = useState<Plant[]>(mockPlants);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPlants = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchPlants();
        setPlants(data);
      } catch (err) {
        console.error('使用模拟数据作为回退:', err);
        setError('无法从服务器加载数据，使用本地数据');
        setPlants(mockPlants);
      } finally {
        setLoading(false);
      }
    };

    loadPlants();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-2">熠辉的花店</h1>
          <p className="text-green-600 text-lg">发现生活中的美好，从一株植物开始</p>
          {error && (
            <p className="text-orange-600 text-sm mt-2">{error}</p>
          )}
        </div>
        
        {loading ? (
          <div className="text-center">
            <p className="text-green-600">正在加载植物数据...</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plants.map((plant) => (
              <PlantCard key={plant.plant_id} plant={plant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlantList;
