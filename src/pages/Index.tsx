
import { useState } from "react";
import PlantList from "../components/PlantList";
import Profile from "../components/Profile";
import { Flower, User } from "lucide-react";

const Index = () => {
  const [activeTab, setActiveTab] = useState<'plants' | 'profile'>('plants');

  return (
    <div className="min-h-screen pb-20">
      {activeTab === 'plants' ? <PlantList /> : <Profile />}
      
      {/* 底部导航 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-green-200 shadow-lg">
        <div className="flex">
          <button
            onClick={() => setActiveTab('plants')}
            className={`flex-1 py-4 px-4 flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'plants' 
                ? 'text-green-600 bg-green-50' 
                : 'text-gray-500 hover:text-green-600'
            }`}
          >
            <Flower className="w-6 h-6" />
            <span className="text-sm font-medium">植物</span>
          </button>
          
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-4 px-4 flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'profile' 
                ? 'text-green-600 bg-green-50' 
                : 'text-gray-500 hover:text-green-600'
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-sm font-medium">我的</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Index;
