
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const DiseaseCard = ({ disease }) => {
  const navigate = useNavigate();

  const getTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'fungal':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'bacterial':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'viral':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'pest':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'healthy':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'high':
        return 'bg-red-50 text-red-700';
      case 'medium':
        return 'bg-orange-50 text-orange-700';
      case 'low':
        return 'bg-green-50 text-green-700';
      default:
        return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <Card
      data-testid={`disease-card-${disease.id}`}
      className="group overflow-hidden border border-border/60 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
      onClick={() => navigate(`/disease/${disease.id}`)}
    >
      <div className="aspect-video overflow-hidden bg-secondary">
        <img
          src={disease.image_url}
          alt={`${disease.plant} - ${disease.disease}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif font-bold text-lg text-foreground leading-tight">
            {disease.disease}
          </h3>
          {disease.severity && (
            <Badge className={`text-xs ${getSeverityColor(disease.severity)}`}>
              {disease.severity}
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground font-medium">{disease.plant}</p>
        <div className="flex items-center gap-2">
          <Badge className={`${getTypeColor(disease.type)} text-xs`}>
            {disease.type}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {disease.description}
        </p>
        <Button
          data-testid={`view-details-${disease.id}`}
          variant="ghost"
          className="w-full mt-2 group/btn hover:bg-primary hover:text-white transition-colors duration-200"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/disease/${disease.id}`);
          }}
        >
          View Details
          <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-200" />
        </Button>
      </div>
    </Card>
  );
};