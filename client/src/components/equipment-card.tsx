import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type Equipment } from "@shared/schema";
import { Link } from "wouter";

interface EquipmentCardProps {
  equipment: Equipment;
  onViewDetails?: (equipment: Equipment) => void;
}

const getProductUrl = (equipment: Equipment) => {
  const urlMap: { [key: string]: string } = {
    "1": "/product/ssl-1850",
    "2": "/product/ssl-3500", 
    "3": "/product/ssl-2800",
    "4": "/product/bhl-4200",
    "5": "/product/bhl-3200",
    "6": "/product/bhl-5500"
  };
  return urlMap[equipment.id] || `/product/${equipment.id}`;
};

export default function EquipmentCard({ equipment, onViewDetails }: EquipmentCardProps) {
  const specifications = JSON.parse(equipment.specifications);
  
  const formatWeight = (weight: number) => {
    return weight.toLocaleString() + " lbs";
  };

  const formatCategory = (category: string) => {
    return category === "mid-size" ? "Mid Size" : "Small Size";
  };

  const formatType = (type: string) => {
    switch (type) {
      case "skid-steer":
        return "SKID STEER";
      case "backhoe":
        return "BACKHOE";
      case "excavator":
        return "EXCAVATOR";
      default:
        return type.toUpperCase();
    }
  };

  return (
    <Card className="bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative">
        <img
          src={equipment.imageUrl}
          alt={equipment.name}
          className="w-full h-48 object-cover"
          data-testid={`equipment-image-${equipment.id}`}
        />
      </div>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-3">
          <Badge 
            className={`px-3 py-1 text-sm font-semibold ${
              equipment.type === "skid-steer" 
                ? "bg-brand-orange text-white" 
                : "bg-steel-gray text-white"
            }`}
          >
            {formatType(equipment.type)}
          </Badge>
          <span className="text-steel-gray font-medium">
            {formatCategory(equipment.category)}
          </span>
        </div>
        
        <h3 className="text-xl font-heading font-bold text-brand-dark mb-2" data-testid={`equipment-name-${equipment.id}`}>
          {equipment.name}
        </h3>
        
        <p className="text-steel-gray mb-4" data-testid={`equipment-description-${equipment.id}`}>
          {equipment.description}
        </p>
        
        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div>
            <span className="text-steel-gray">Operating Weight:</span>
            <span className="font-semibold block" data-testid={`equipment-weight-${equipment.id}`}>
              {formatWeight(equipment.operatingWeight)}
            </span>
          </div>
          <div>
            <span className="text-steel-gray">
              {equipment.liftCapacity ? "Lift Capacity:" : "Dig Depth:"}
            </span>
            <span className="font-semibold block" data-testid={`equipment-capacity-${equipment.id}`}>
              {equipment.liftCapacity 
                ? formatWeight(equipment.liftCapacity)
                : equipment.digDepth + " ft"
              }
            </span>
          </div>
        </div>
        
        {equipment.dailyRate && (
          <div className="mb-4 p-3 bg-brand-orange/10 rounded-lg">
            <span className="text-sm text-steel-gray">Starting at:</span>
            <div className="font-semibold text-brand-orange text-lg" data-testid={`equipment-rate-${equipment.id}`}>
              ${equipment.dailyRate}/day
            </div>
          </div>
        )}
        
        <Button
          asChild
          className="w-full bg-brand-orange hover:bg-orange-600 text-white py-3 font-semibold transition-colors"
          data-testid={`view-details-button-${equipment.id}`}
        >
          <Link href={getProductUrl(equipment)}>
            View Details
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
