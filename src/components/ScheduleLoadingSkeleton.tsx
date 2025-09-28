import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const ScheduleLoadingSkeleton = () => {
  return (
    <div className="space-y-4 sm:space-y-6">
      {[...Array(5)].map((_, index) => (
        <Card key={index} className="cultural-card overflow-hidden animate-pulse">
          <CardContent className="p-4 sm:p-5 md:p-6">
            <div className="flex flex-col gap-3 sm:gap-4">
              <div className="flex-1">
                {/* Time and Status Row Skeleton - Mobile-first */}
                <div className="flex flex-col gap-3 mb-4">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-muted rounded mr-2 flex-shrink-0" />
                    <div className="w-20 sm:w-24 h-4 bg-muted rounded" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <div className="w-16 sm:w-20 h-8 bg-muted rounded-full" />
                    <div className="w-18 sm:w-22 h-8 bg-muted rounded-full" />
                  </div>
                </div>
                
                {/* Title Skeleton - Responsive */}
                <div className="mb-3 sm:mb-4">
                  <div className="w-full sm:w-3/4 h-5 sm:h-6 bg-muted rounded mb-2" />
                  <div className="w-3/4 sm:w-1/2 h-5 sm:h-6 bg-muted rounded" />
                </div>
                
                {/* Details Skeleton - Better mobile spacing */}
                <div className="space-y-3">
                  <div className="flex items-start">
                    <div className="w-4 h-4 bg-muted rounded mr-3 mt-0.5 flex-shrink-0" />
                    <div className="w-32 sm:w-40 h-4 bg-muted rounded" />
                  </div>
                  <div className="flex items-start">
                    <div className="w-4 h-4 bg-muted rounded mr-3 mt-0.5 flex-shrink-0" />
                    <div className="w-28 sm:w-32 h-4 bg-muted rounded" />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="w-16 sm:w-20 h-8 bg-muted rounded-full" />
                    <div className="flex gap-2">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 bg-muted rounded-lg" />
                      <div className="w-10 h-10 sm:w-11 sm:h-11 bg-muted rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ScheduleLoadingSkeleton;