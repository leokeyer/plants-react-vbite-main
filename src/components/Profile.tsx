
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, MapPin, Clock, Heart } from "lucide-react";

const Profile = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 p-4">
      <div className="container mx-auto max-w-2xl">
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center">
            <Heart className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-green-800 mb-2">熠辉的花店</h1>
          <p className="text-green-600">用心栽培每一株植物，传递生活的美好</p>
        </div>

        <div className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm border-green-200/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <Phone className="w-5 h-5" />
                联系方式
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">如需订购植物，请直接联系我们：</p>
              <a 
                href="tel:1888888888"
                className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                <Phone className="w-4 h-4" />
                立即订购
              </a>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-green-200/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <MapPin className="w-5 h-5" />
                店铺位置
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">我们位于城市中心，交通便利，欢迎您前来参观选购。</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-green-200/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <Clock className="w-5 h-5" />
                营业时间
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-gray-700">
                <p>周一至周日：9:00 - 21:00</p>
                <p>节假日正常营业</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-green-200/50">
            <CardHeader>
              <CardTitle className="text-green-800">关于我们</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                熠辉的花店成立多年来，一直致力于为客户提供最优质的植物和花卉。
                我们精心挑选每一株植物，确保它们健康茁壮。无论是装饰家居、
                表达情感还是庆祝特殊时刻，我们都能为您找到完美的植物伙伴。
                让生活因植物而更加美好！
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
