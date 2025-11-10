import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Phone, Heart, Leaf } from "lucide-react";
import { Plant } from "../types/plant";
import { fetchPlantById } from "../services/api";

const PlantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plant, setPlant] = useState<Plant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPlant = async () => {
      if (!id) {
        setError('植物ID无效');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const plantData = await fetchPlantById(id);
        setPlant(plantData);
      } catch (err) {
        console.error('获取植物详情出错:', err);
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('网络错误，请稍后重试');
        }
      } finally {
        setLoading(false);
      }
    };

    loadPlant();
  }, [id]);

  const handleCall = () => {
    window.location.href = 'tel:1888888888';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
        <div className="text-center">
          <div className="text-lg text-green-600 mb-4">加载中...</div>
          <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    );
  }

  if (error || !plant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">{error || '植物未找到'}</h1>
          <Button onClick={() => navigate('/')} variant="outline">
            返回首页
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      {/* 顶部导航 */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b border-green-200">
        <div className="flex items-center p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/')}
            className="mr-3"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-lg font-semibold text-green-800">植物详情</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        {/* 植物图片 */}
        <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6 shadow-lg">
          <img
            src={plant.plant_image}
            alt={plant.plant_name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* 植物信息卡片 */}
        <Card className="mb-6 bg-white/80 backdrop-blur-sm border-green-200/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-green-800 mb-2">{plant.plant_name}</h2>
                <div className="flex items-center gap-2 text-green-600">
                  <Leaf className="w-4 h-4" />
                  <span className="text-sm">熠辉的花店精选</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-green-600 mb-1">¥{plant.plant_price}</div>
              </div>
            </div>

            <div className="border-t border-green-100 pt-4">
              <h3 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                <Heart className="w-4 h-4" />
                植物介绍
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {plant.plant_description || '暂无描述'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 购买说明 */}
        <Card className="mb-6 bg-gradient-to-r from-green-50 to-green-100/50 border-green-200">
          <CardContent className="p-6">
            <h3 className="font-semibold text-green-800 mb-3">购买须知</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• 所有植物均经过精心养护，确保健康茁壮</li>
              <li>• 提供专业的养护指导和售后服务</li>
              <li>• 支持同城配送，也可到店自取</li>
              <li>• 如有特殊需求，请提前电话沟通</li>
            </ul>
          </CardContent>
        </Card>

        {/* 立即订购按钮 */}
        <div className="sticky bottom-6">
          <Button
            onClick={handleCall}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 text-lg font-semibold rounded-xl shadow-lg"
            size="lg"
          >
            <Phone className="w-5 h-5 mr-2" />
            订购植物
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PlantDetail;
