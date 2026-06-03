import { Suspense } from 'react';
import DashboardLayout from '@/component/DashboardLayout';
import DashboardGrid from '@/component/DashboardGrid';
import DashboardErrorBoundary from '@/component/DashboardErrorBoundary';
import SkeletonLoader from '@/component/SkeletonLoader';

export default function Home() {
  return (
    <DashboardLayout>
      <DashboardErrorBoundary title="Course Modules Connection Failure">
        <Suspense fallback={<SkeletonLoader />}>
          <DashboardGrid />
        </Suspense>
      </DashboardErrorBoundary>
    </DashboardLayout>
  );
}
